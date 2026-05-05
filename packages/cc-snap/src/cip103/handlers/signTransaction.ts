import type { Call, InvocationsSignerDetails } from 'starknet';

import type { SnapState } from '../../types/snapState';
import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signTransactions,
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
  Cip103JsonObject,
  Cip103SignTransactionParams,
  Cip103SignTransactionResult,
} from '../types';

/**
 * Validates the cip103_signTransaction params payload.
 *
 * @param params - The raw request params.
 */
function assertSignTransactionParams(
  params: unknown,
): asserts params is Cip103SignTransactionParams {
  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (typeof typedParams.accountAddress !== 'string') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction accountAddress must be a string',
    );
  }

  if (
    !typedParams.transaction ||
    Array.isArray(typedParams.transaction) ||
    typeof typedParams.transaction !== 'object'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction transaction must be an object',
    );
  }

  if (
    typedParams.networkChainId !== undefined &&
    typeof typedParams.networkChainId !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction networkChainId must be a string',
    );
  }
}

/**
 * Resolves a stored account by address and network.
 *
 * @param state - The current snap state.
 * @param accountAddress - The requested signing account.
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
 * Extracts and validates the transaction signing payload expected by the
 * existing Starknet signing utility.
 *
 * @param transaction - The CIP-0103 transaction object.
 * @returns The normalized signing payload.
 */
function parseSigningPayload(transaction: Cip103JsonObject): {
  transactions: Call[];
  transactionsDetail: InvocationsSignerDetails;
} {
  const { transactions, transactionsDetail } = transaction;

  if (!Array.isArray(transactions)) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction transaction.transactions must be an array',
    );
  }

  if (
    !transactionsDetail ||
    Array.isArray(transactionsDetail) ||
    typeof transactionsDetail !== 'object'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 signTransaction transaction.transactionsDetail must be an object',
    );
  }

  return {
    transactions: transactions as unknown as Call[],
    transactionsDetail:
      transactionsDetail as unknown as InvocationsSignerDetails,
  };
}

/**
 * Signs a transaction for a session-authorized account after explicit user
 * confirmation.
 *
 * @param request - The incoming CIP-0103 signTransaction request.
 * @param context - The CIP-0103 handler context.
 * @returns The serialized signature payload.
 */
export const signTransactionHandler: Cip103Handler<
  Cip103SignTransactionParams
> = async (request, context) => {
  assertSignTransactionParams(request.params);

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
      'Unable to resolve a network for the CIP-0103 transaction signing request',
      { origin: context.origin, accountAddress: request.params.accountAddress },
    );
  }

  if (
    session.networkChainId !== undefined &&
    session.networkChainId !== networkChainId
  ) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction signing request network does not match the active session',
      {
        origin: context.origin,
        sessionNetworkChainId: session.networkChainId,
        requestedNetworkChainId: networkChainId,
      },
    );
  }

  if (!session.accountAddresses.includes(request.params.accountAddress)) {
    throw new Cip103UnauthorizedError(
      'CIP-0103 transaction signing request account is not authorized for this session',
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
      'Unable to resolve the requested CIP-0103 signing account on the authorized network',
      {
        origin: context.origin,
        accountAddress: request.params.accountAddress,
        networkChainId,
      },
    );
  }

  await dialogService.confirmSignTransaction({
    origin: context.origin,
    accountAddress: request.params.accountAddress,
    networkChainId,
    transaction: request.params.transaction,
  });

  const { transactions, transactionsDetail } = parseSigningPayload(
    request.params.transaction,
  );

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

  const signature = await signTransactions(
    privateKey,
    transactions,
    transactionsDetail,
  );

  const result: Cip103SignTransactionResult = {
    signature: JSON.stringify(signature),
  };

  return result;
};
