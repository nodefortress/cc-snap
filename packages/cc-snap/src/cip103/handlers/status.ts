import { Cip103InvalidParamsError } from '../errors';
import { toOpenRpcStatus } from '../openrpc';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type { Cip103Handler } from '../types';

/**
 *
 * @param params
 */
function assertEmptyParams(
  params: unknown,
): asserts params is Record<string, never> | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 status params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError('CIP-0103 status params must be empty');
  }
}

export const statusHandler: Cip103Handler = async (request, context) => {
  assertEmptyParams(request.params);

  const state = await getCip103State();
  const session = await sessionManager.getSession(context.origin);
  const network = session?.networkChainId
    ? state.networks.find(
        (candidate) => candidate.chainId === session.networkChainId,
      ) ??
      (state.currentNetwork?.chainId === session.networkChainId
        ? state.currentNetwork
        : null)
    : state.currentNetwork ?? null;

  return toOpenRpcStatus({ session, network });
};
