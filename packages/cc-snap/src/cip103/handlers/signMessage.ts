import type { TypedData } from 'starknet';

import type { SnapState } from '../../types/snapState';
import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signMessage as signMessageWithPrivateKey,
} from '../../utils/starknetUtils';
import { dialogService } from '../dialog-service';
import {
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type {
  Cip103Handler,
  Cip103SignMessageParams,
  Cip103SignMessageResult,
} from '../types';

/**
 * Validates the cip103_signMessage params payload.
 *
 * @param params - The raw request params.
 */
function assertSignMessageParams(
  params: unknown,
): asserts params is Cip103SignMessageParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signMessage params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (
    typedParams.accountAddress !== undefined &&
    typeof typedParams.accountAddress !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signMessage accountAddress must be a string',
    );
  }

  if (typedParams.message === undefined) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signMessage message is required',
    );
  }

  if (
    typedParams.networkChainId !== undefined &&
    typeof typedParams.networkChainId !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signMessage networkChainId must be a string',
    );
  }
}

/**
 *
 * @param state
 * @param accountAddress
 * @param networkChainId
 */
function getAuthorizedAccount(
  state: Awaited<ReturnType<typeof getCip103State>>,
  accountAddress: string,
  networkChainId: string,
) {
  return state.accContracts.find(
    (account) =>
      account.address === accountAddress && account.chainId === networkChainId,
  );
}

/**
 * Signs a typed-data message for a session-authorized account after explicit
 * user confirmation.
 *
 * @param request - The incoming CIP-0103 signMessage request.
 * @param context - The CIP-0103 handler context.
 * @returns The serialized signature payload.
 */
export const signMessageHandler: Cip103Handler<
  Cip103SignMessageParams
> = async (request, context) => {
  assertSignMessageParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'message:sign',
  );
  const state = await getCip103State();
  const networkChainId =
    request.params.networkChainId ??
    session.networkChainId ??
    state.currentNetwork?.chainId;

  if (!networkChainId) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve a network for the CIP-0103 message signing request',
      { origin: context.origin, accountAddress: request.params.accountAddress },
    );
  }

  const accountAddress =
    request.params.accountAddress ?? session.accountAddresses[0];

  if (!accountAddress) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve a CIP-0103 signing account for this session',
      { origin: context.origin },
    );
  }

  if (
    session.networkChainId !== undefined &&
    session.networkChainId !== networkChainId
  ) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 message signing request network does not match the active session',
      {
        origin: context.origin,
        sessionNetworkChainId: session.networkChainId,
        requestedNetworkChainId: networkChainId,
      },
    );
  }

  if (!session.accountAddresses.includes(accountAddress)) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 message signing request account is not authorized for this session',
      {
        origin: context.origin,
        accountAddress,
      },
    );
  }

  const account = getAuthorizedAccount(state, accountAddress, networkChainId);

  if (!account) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve the requested CIP-0103 signing account on the authorized network',
      {
        origin: context.origin,
        accountAddress,
        networkChainId,
      },
    );
  }

  await dialogService.confirmSignMessage({
    origin: context.origin,
    accountAddress,
    networkChainId,
    message: request.params.message,
  });

  const keyDeriver = await getEd25519Deriver();
  const network =
    state.networks.find((candidate) => candidate.chainId === networkChainId) ??
    (state.currentNetwork?.chainId === networkChainId
      ? state.currentNetwork
      : null);

  if (!network) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve the requested CIP-0103 network configuration',
      {
        origin: context.origin,
        networkChainId,
      },
    );
  }

  const { privateKey } = await getKeysFromAddress(
    keyDeriver,
    network,
    state as SnapState,
    account.address,
  );

  const signature = await signMessageWithPrivateKey(
    privateKey,
    request.params.message as unknown as TypedData,
    accountAddress,
  );

  const result: Cip103SignMessageResult = {
    signature: JSON.stringify(signature),
  };

  return result;
};
