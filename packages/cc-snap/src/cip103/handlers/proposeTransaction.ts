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
  Cip103ProposeTransactionParams,
  Cip103ProposeTransactionResult,
} from '../types';

/**
 * Validates the cip103_proposeTransaction params payload.
 *
 * @param params - The raw request params.
 */
function assertProposeTransactionParams(
  params: unknown,
): asserts params is Cip103ProposeTransactionParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 proposeTransaction params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (typeof typedParams.accountAddress !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 proposeTransaction accountAddress must be a string',
    );
  }

  if (
    !typedParams.transaction ||
    Array.isArray(typedParams.transaction) ||
    typeof typedParams.transaction !== 'object'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 proposeTransaction transaction must be an object',
    );
  }

  if (
    typedParams.networkChainId !== undefined &&
    typeof typedParams.networkChainId !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 proposeTransaction networkChainId must be a string',
    );
  }
}

/**
 * Confirms a transaction proposal for a session-authorized account without
 * submitting it. This provides an additive protocol surface while more
 * advanced proposal lifecycle management is built out.
 *
 * @param request - The incoming CIP-0103 proposeTransaction request.
 * @param context - The CIP-0103 handler context.
 * @returns An accepted proposal response.
 */
export const proposeTransactionHandler: Cip103Handler<
  Cip103ProposeTransactionParams
> = async (request, context) => {
  assertProposeTransactionParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'transaction:propose',
  );
  const state = await getCip103State();
  const networkChainId =
    request.params.networkChainId ??
    session.networkChainId ??
    state.currentNetwork?.chainId;

  if (!networkChainId) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve a network for the CIP-0103 transaction proposal request',
      { origin: context.origin, accountAddress: request.params.accountAddress },
    );
  }

  if (
    session.networkChainId !== undefined &&
    session.networkChainId !== networkChainId
  ) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction proposal request network does not match the active session',
      {
        origin: context.origin,
        sessionNetworkChainId: session.networkChainId,
        requestedNetworkChainId: networkChainId,
      },
    );
  }

  if (!session.accountAddresses.includes(request.params.accountAddress)) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction proposal request account is not authorized for this session',
      {
        origin: context.origin,
        accountAddress: request.params.accountAddress,
      },
    );
  }

  await dialogService.confirmProposeTransaction({
    origin: context.origin,
    accountAddress: request.params.accountAddress,
    networkChainId,
    transaction: request.params.transaction,
  });

  const result: Cip103ProposeTransactionResult = {
    proposalId: `${context.origin}:${request.id ?? 'proposal'}:${Date.now()}`,
    status: 'accepted',
  };

  return result;
};
