import { Cip103InvalidParamsError } from '../errors';
import { toOpenRpcNetwork } from '../openrpc';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type { Cip103GetNetworkResult, Cip103Handler } from '../types';

/**
 * Validates the cip103_getNetwork params payload.
 *
 * @param params - The raw request params.
 */
function assertGetNetworkParams(
  params: unknown,
): asserts params is Record<string, never> | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getNetwork params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getNetwork params must be empty',
    );
  }
}

/**
 * Returns the currently authorized network for the requesting origin.
 *
 * The network is resolved from the active session's networkChainId when
 * available, otherwise it falls back to the snap's current network.
 *
 * @param request - The incoming CIP-0103 network request.
 * @param context - The CIP-0103 handler context.
 * @returns The resolved authorized network reference.
 */
export const getNetworkHandler: Cip103Handler = async (request, context) => {
  assertGetNetworkParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'network:read',
  );
  const state = await getCip103State();

  const chainId = session.networkChainId ?? state.currentNetwork?.chainId;

  if (!chainId) {
    throw new Cip103InvalidParamsError(
      'Unable to resolve a network for the active CIP-0103 session',
      { origin: context.origin },
    );
  }

  const resolvedNetwork =
    state.networks.find((network) => network.chainId === chainId) ??
    (state.currentNetwork?.chainId === chainId ? state.currentNetwork : null);

  const result: Cip103GetNetworkResult = resolvedNetwork
    ? toOpenRpcNetwork(resolvedNetwork)
    : { networkId: chainId };

  return result;
};
