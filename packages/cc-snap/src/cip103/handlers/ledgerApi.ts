import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

import type { SnapState } from '../../types/snapState';
import { getNonce } from '../../utils/keyPair';
import { getEd25519Deriver } from '../../utils/snap';
import { getKeysFromAddress } from '../../utils/starknetUtils';
import { logger } from '../../utils/logger';
import { WalletApi } from '../../wallet/account/walletApi';
import {
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type { Cip103Handler, Cip103LedgerApiParams } from '../types';
import { resolveAuthorizedAccount } from './shared';

const REQUEST_METHODS = ['get', 'post'];

/**
 *
 * @param params
 */
function assertLedgerApiParams(
  params: unknown,
): asserts params is Cip103LedgerApiParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 ledgerApi params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (
    typeof typedParams.requestMethod !== 'string' ||
    !REQUEST_METHODS.includes(typedParams.requestMethod)
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 ledgerApi requestMethod must be one of get, post',
    );
  }

  if (typeof typedParams.resource !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 ledgerApi resource must be a string',
    );
  }
}

export const ledgerApiHandler: Cip103Handler<Cip103LedgerApiParams> = async (
  request,
  context,
) => {
  assertLedgerApiParams(request.params);

  // NOTE: Using console.error for diagnostics — Terser strips console.log
  console.error('[cip103_ledgerApi] params:', JSON.stringify(request.params));

  const session = await sessionManager.requireScope(context.origin, 'ledger:read');
  console.error('[cip103_ledgerApi] session scopes:', JSON.stringify(session.scopes));
  console.error('[cip103_ledgerApi] session accountAddresses:', JSON.stringify(session.accountAddresses));

  const state = await getCip103State();
  console.error('[cip103_ledgerApi] accContracts count:', state.accContracts.length);
  console.error('[cip103_ledgerApi] accContracts:', JSON.stringify(
    state.accContracts.map((a: any) => ({
      address: a.address,
      chainId: a.chainId,
      partyId: a.partyId,
    })),
  ));

  let account: any;
  let partyId: string;
  try {
    const resolved = resolveAuthorizedAccount(state, session, 'ledgerApi');
    account = resolved.account;
    partyId = resolved.partyId;
    console.error('[cip103_ledgerApi] resolved account:', account.address, 'partyId:', partyId);
  } catch (resolveErr: any) {
    console.error('[cip103_ledgerApi] resolveAuthorizedAccount FAILED:', resolveErr?.message ?? resolveErr);
    throw resolveErr;
  }

  const networkChainId =
    session.networkChainId ?? account.chainId ?? state.currentNetwork?.chainId;
  const network =
    state.networks.find((candidate: any) => candidate.chainId === networkChainId) ??
    (state.currentNetwork?.chainId === networkChainId
      ? state.currentNetwork
      : null);

  console.error('[cip103_ledgerApi] networkChainId:', networkChainId, 'network found:', !!network);

  if (!network) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve the requested CIP-0103 network configuration',
      { origin: context.origin, networkChainId },
    );
  }

  let publicKeyB64: string;
  let privateKeyB64: string;
  try {
    const keyDeriver = await getEd25519Deriver();
    const keys = await getKeysFromAddress(
      keyDeriver,
      network,
      state as SnapState,
      account.address,
    );
    // keys.privateKey is a 32-byte seed (Uint8Array).
    // getNonce → signTransactionHash expects base64-encoded NaCl signing keys,
    // just like createAccount.ts does: nacl.sign.keyPair.fromSeed → encodeBase64.
    const keypair = nacl.sign.keyPair.fromSeed(keys.privateKey);
    publicKeyB64 = naclUtil.encodeBase64(keypair.publicKey);
    privateKeyB64 = naclUtil.encodeBase64(keypair.secretKey);
    console.error('[cip103_ledgerApi] keys derived, publicKeyB64 length:', publicKeyB64.length);
  } catch (keyErr: any) {
    console.error('[cip103_ledgerApi] key derivation FAILED:', keyErr?.message ?? keyErr);
    throw keyErr;
  }

  const nonce = getNonce(publicKeyB64, privateKeyB64);
  console.error('[cip103_ledgerApi] nonce generated, calling WalletApi.ledgerApi()');

  try {
    const result = await WalletApi.ledgerApi(
      partyId,
      request.params as unknown as Record<string, unknown>,
      nonce,
    );
    console.error('[cip103_ledgerApi] WalletApi.ledgerApi() succeeded');
    return result as any;
  } catch (fetchErr: any) {
    console.error('[cip103_ledgerApi] WalletApi.ledgerApi() FAILED:', fetchErr?.message ?? fetchErr);
    throw fetchErr;
  }
};
