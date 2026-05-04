import { Cip103InvalidParamsError } from '../errors';
import { toOpenRpcWalletAccount } from '../openrpc';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type { Cip103Handler, Cip103ListAccountsResult } from '../types';

/**
 * Validates the cip103_getAccounts/cip103_listAccounts params payload.
 *
 * @param params - The raw request params.
 */
function assertGetAccountsParams(
  params: unknown,
): asserts params is Record<string, never> | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getAccounts params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getAccounts params must be empty',
    );
  }
}

/**
 * Returns the session-authorized accounts for the requesting origin.
 *
 * Supports both `cip103_getAccounts` from the implementation task list and
 * `cip103_listAccounts` from the current schema/constant set.
 *
 * @param request - The incoming CIP-0103 accounts request.
 * @param context - The CIP-0103 handler context.
 * @returns The accounts authorized for the active session.
 */
export const getAccountsHandler: Cip103Handler = async (request, context) => {
  assertGetAccountsParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'accounts:read',
  );
  const state = await getCip103State();

  const result: Cip103ListAccountsResult = state.accContracts
    .filter((account) => {
      const matchesAuthorizedAddress = session.accountAddresses.includes(
        account.address,
      );
      const matchesSessionNetwork =
        !session.networkChainId || account.chainId === session.networkChainId;

      return matchesAuthorizedAddress && matchesSessionNetwork;
    })
    .sort((a, b) => a.addressIndex - b.addressIndex)
    .map((account, index) => toOpenRpcWalletAccount(account, index === 0));

  return result;
};
