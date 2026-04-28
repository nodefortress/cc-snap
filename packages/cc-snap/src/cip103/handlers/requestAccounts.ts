import type {
  Cip103ConnectParams,
  Cip103Handler,
  Cip103RequestAccountsResult,
} from '../types';
import { connectHandler } from './connect';
import { getAccountsHandler } from './getAccounts';

/**
 * Establishes or refreshes a CIP-0103 session and returns the currently
 * authorized accounts for the requesting origin.
 *
 * This bridges the connect/session flow with the account enumeration flow so
 * dApps can perform a single `cip103_requestAccounts` call.
 *
 * @param request - The incoming CIP-0103 requestAccounts request.
 * @param context - The CIP-0103 handler context.
 * @returns The authorized accounts and active session.
 */
export const requestAccountsHandler: Cip103Handler<
  Cip103ConnectParams
> = async (request, context) => {
  const connectResult = await connectHandler(request, context);
  const accountsResult = await getAccountsHandler(
    {
      ...request,
      method: 'cip103_getAccounts',
      params: {},
    },
    context,
  );

  const result: Cip103RequestAccountsResult = {
    accounts: (
      accountsResult as {
        accounts: Cip103RequestAccountsResult['accounts'];
      }
    ).accounts,
    session: connectResult.session,
  };

  return result;
};
