import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

import type { SnapState } from '../../types/snapState';
import { getNonce } from '../../utils/keyPair';
import { getEd25519Deriver } from '../../utils/snap';
import { getKeysFromAddress } from '../../utils/starknetUtils';
import { WalletApi } from '../../wallet/account/walletApi';
import {
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type {
  Cip103Handler,
  Cip103PrepareExecuteParams,
  Cip103PrepareExecuteResult,
} from '../types';
import { resolveAuthorizedAccount } from './shared';

/**
 *
 * @param params
 */
function assertPrepareExecuteParams(
  params: unknown,
): asserts params is Cip103PrepareExecuteParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 prepareExecute params must be an object',
    );
  }

  // `commands` may be either a plain object (legacy snap adapter format)
  // or an array of command objects (Canton Ledger API / SDK format, e.g.
  // [{ CreateCommand: { ... } }]).  Both are valid.
  const cmds = (params as Record<string, unknown>).commands;
  if (
    !cmds ||
    (typeof cmds !== 'object')
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 prepareExecute commands must be an object or array',
    );
  }
}

function assertOnlyPartyList(value: unknown, partyId: string, fieldName: string) {
  if (value === undefined) {
    return;
  }

  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) {
    throw new Cip103InvalidParamsError(
      `CIP-0103 ${fieldName} must be an array of party IDs`,
    );
  }

  if (value.some((item) => item !== partyId)) {
    throw new Cip103UnauthorizedError(
      `CIP-0103 ${fieldName} may only contain the authenticated party`,
      { fieldName, partyId },
    );
  }
}

export async function prepareExecuteWithContext(
  request: Parameters<Cip103Handler<Cip103PrepareExecuteParams>>[0],
  context: Parameters<Cip103Handler<Cip103PrepareExecuteParams>>[1],
) {
  assertPrepareExecuteParams(request.params);
  const session = await sessionManager.requireScope(
    context.origin,
    'transaction:sign',
  );
  const state = await getCip103State();
  const { account, partyId } = resolveAuthorizedAccount(
    state,
    session,
    'transaction',
  );
  const networkChainId =
    session.networkChainId ?? account.chainId ?? state.currentNetwork?.chainId;
  const network =
    state.networks.find((candidate) => candidate.chainId === networkChainId) ??
    (state.currentNetwork?.chainId === networkChainId
      ? state.currentNetwork
      : null);

  if (!network) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve the requested CIP-0103 network configuration',
      { origin: context.origin, networkChainId },
    );
  }

  assertOnlyPartyList(request.params.actAs, partyId, 'actAs');
  assertOnlyPartyList(request.params.readAs, partyId, 'readAs');

  const keyDeriver = await getEd25519Deriver();
  const keys = await getKeysFromAddress(
    keyDeriver,
    network,
    state as SnapState,
    account.address,
  );
  // keys.privateKey is a 32-byte seed (Uint8Array).
  // getNonce → signTransactionHash expects base64-encoded NaCl signing keys,
  // same as createAccount.ts: nacl.sign.keyPair.fromSeed → encodeBase64.
  const keypair = nacl.sign.keyPair.fromSeed(keys.privateKey);
  const publicKey = naclUtil.encodeBase64(keypair.publicKey);
  const privateKey = naclUtil.encodeBase64(keypair.secretKey);
  const nonce = getNonce(publicKey, privateKey);
  // Forward only the fields wallet-api `/cip103/prepare-execute` understands,
  // rather than passing the dApp's raw params object through. This prevents
  // unknown fields from being shipped over the wire and makes future
  // server-side schema changes explicit at this boundary.
  const prepareExecutePayload: Record<string, unknown> = {
    commands: request.params.commands,
  };
  if (request.params.actAs !== undefined) {
    prepareExecutePayload.actAs = request.params.actAs;
  }
  if (request.params.readAs !== undefined) {
    prepareExecutePayload.readAs = request.params.readAs;
  }
  if (request.params.disclosedContracts !== undefined) {
    prepareExecutePayload.disclosedContracts = request.params.disclosedContracts;
  }
  if (request.params.commandId !== undefined) {
    prepareExecutePayload.commandId = request.params.commandId;
  }
  if (request.params.synchronizerId !== undefined) {
    prepareExecutePayload.synchronizerId = request.params.synchronizerId;
  }
  if (request.params.packageIdSelectionPreference !== undefined) {
    prepareExecutePayload.packageIdSelectionPreference =
      request.params.packageIdSelectionPreference;
  }
  const prepared = (await WalletApi.prepareExecute(
    partyId,
    prepareExecutePayload,
    nonce,
  )) as Cip103PrepareExecuteResult;

  return {
    account,
    partyId,
    networkChainId,
    privateKey,
    nonce,
    prepared,
    synchronizerId: request.params.synchronizerId,
  };
}

export const prepareExecuteHandler: Cip103Handler<
  Cip103PrepareExecuteParams
> = async (request, context) => {
  const result = await prepareExecuteWithContext(request, context);

  return result.prepared;
};
