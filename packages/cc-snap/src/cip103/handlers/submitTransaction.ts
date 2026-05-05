import type { SnapState } from '../../types/snapState';
import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signAndSubmitTransaction,
  verifyPreparedTransaction,
} from '../../utils/starknetUtils';
import { dialogService } from '../dialog-service';
import {
  Cip103InternalError,
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type {
  Cip103Handler,
  Cip103JsonObject,
  Cip103SubmitTransactionParams,
  Cip103SubmitTransactionResult,
} from '../types';

/**
 * Validates the cip103_submitTransaction params payload.
 *
 * @param params - The raw request params.
 */
function assertSubmitTransactionParams(
  params: unknown,
): asserts params is Cip103SubmitTransactionParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (typeof typedParams.accountAddress !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction accountAddress must be a string',
    );
  }

  if (
    !typedParams.transaction ||
    Array.isArray(typedParams.transaction) ||
    typeof typedParams.transaction !== 'object'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction transaction must be an object',
    );
  }

  if (
    typedParams.networkChainId !== undefined &&
    typeof typedParams.networkChainId !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction networkChainId must be a string',
    );
  }
}

/**
 * Resolves a stored account by address and network.
 *
 * @param state - The current snap state.
 * @param accountAddress - The requested account.
 * @param networkChainId - The resolved network chain ID.
 * @returns The matching account.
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
 * Extracts and validates the prepared transaction payload required for
 * participant submission.
 *
 * @param transaction - The CIP-0103 transaction object.
 * @returns The normalized prepared transaction payload.
 */
function parsePreparedTransaction(transaction: Cip103JsonObject): any {
  const { preparedTx } = transaction as Record<string, unknown>;

  if (
    !preparedTx ||
    Array.isArray(preparedTx) ||
    typeof preparedTx !== 'object'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction transaction.preparedTx must be an object',
    );
  }

  const typedPreparedTx = preparedTx as Record<string, unknown>;

  if (typeof typedPreparedTx.preparedTransaction !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction transaction.preparedTx.preparedTransaction must be a string',
    );
  }

  if (typeof typedPreparedTx.preparedTransactionHash !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 submitTransaction transaction.preparedTx.preparedTransactionHash must be a string',
    );
  }

  return preparedTx;
}

/**
 * Signs and submits a prepared transaction for a session-authorized account
 * after explicit user confirmation.
 *
 * @param request - The incoming CIP-0103 submitTransaction request.
 * @param context - The CIP-0103 handler context.
 * @returns The submitted transaction hash.
 */
export const submitTransactionHandler: Cip103Handler<
  Cip103SubmitTransactionParams
> = async (request, context) => {
  assertSubmitTransactionParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'transaction:sign',
  );
  const state = await getCip103State();
  const networkChainId =
    request.params.networkChainId ??
    session.networkChainId ??
    state.currentNetwork?.chainId;

  if (!networkChainId) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve a network for the CIP-0103 transaction submission request',
      { origin: context.origin, accountAddress: request.params.accountAddress },
    );
  }

  if (
    session.networkChainId !== undefined &&
    session.networkChainId !== networkChainId
  ) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction submission request network does not match the active session',
      {
        origin: context.origin,
        sessionNetworkChainId: session.networkChainId,
        requestedNetworkChainId: networkChainId,
      },
    );
  }

  if (!session.accountAddresses.includes(request.params.accountAddress)) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction submission request account is not authorized for this session',
      {
        origin: context.origin,
        accountAddress: request.params.accountAddress,
      },
    );
  }

  const account = getAuthorizedAccount(
    state,
    request.params.accountAddress,
    networkChainId,
  );

  if (!account) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve the requested CIP-0103 submission account on the authorized network',
      {
        origin: context.origin,
        accountAddress: request.params.accountAddress,
        networkChainId,
      },
    );
  }

  await dialogService.confirmSubmitTransaction({
    origin: context.origin,
    accountAddress: request.params.accountAddress,
    networkChainId,
    transaction: request.params.transaction,
  });

  const preparedTx = parsePreparedTransaction(request.params.transaction);
  await verifyPreparedTransaction(preparedTx);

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

  const submission = await signAndSubmitTransaction(
    account.address,
    privateKey,
    preparedTx,
  );

  if (!submission?.updateId || typeof submission.updateId !== 'string') {
    throw new Cip103InternalError(
      'CIP-0103 transaction submission did not return a transaction hash',
      {
        origin: context.origin,
        accountAddress: request.params.accountAddress,
        networkChainId,
      },
    );
  }

  const result: Cip103SubmitTransactionResult = {
    transactionHash: submission.updateId,
  };

  return result;
};
