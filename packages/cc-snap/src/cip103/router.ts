import { Cip103MethodNotFoundError, toCip103Error } from './errors';
import { connectHandler } from './handlers/connect';
import { disconnectHandler } from './handlers/disconnect';
import { discoverHandler } from './handlers/discover';
import { getAccountsHandler } from './handlers/getAccounts';
import { getNetworkHandler } from './handlers/getNetwork';
import { getPrimaryAccountHandler } from './handlers/getPrimaryAccount';
import { getSessionHandler } from './handlers/getSession';
import { getVersionHandler } from './handlers/getVersion';
import { isConnectedHandler } from './handlers/isConnected';
import { ledgerApiHandler } from './handlers/ledgerApi';
import { prepareExecuteHandler } from './handlers/prepareExecute';
import { prepareExecuteAndWaitHandler } from './handlers/prepareExecuteAndWait';
import { proposeTransactionHandler } from './handlers/proposeTransaction';
import { requestAccountsHandler } from './handlers/requestAccounts';
import { signMessageHandler } from './handlers/signMessage';
import { signTransactionHandler } from './handlers/signTransaction';
import { statusHandler } from './handlers/status';
import { submitTransactionHandler } from './handlers/submitTransaction';
import {
  beginCip103Observation,
  observeCip103Failure,
  observeCip103Success,
} from './observability';
import type { Cip103Handler, Cip103Method, Cip103Request } from './types';

const handlers = new Map<Cip103Method, Cip103Handler>([
  ['cip103_discover', discoverHandler],
  ['cip103_getVersion', getVersionHandler],
  ['cip103_connect', connectHandler],
  ['cip103_getSession', getSessionHandler],
  ['cip103_disconnect', disconnectHandler],
  ['cip103_getNetwork', getNetworkHandler],
  ['cip103_getActiveNetwork', getNetworkHandler],
  ['cip103_getAccounts', getAccountsHandler],
  ['cip103_listAccounts', getAccountsHandler],
  ['cip103_getPrimaryAccount', getPrimaryAccountHandler],
  ['cip103_isConnected', isConnectedHandler],
  ['cip103_status', statusHandler],
  ['cip103_requestAccounts', requestAccountsHandler],
  ['cip103_signMessage', signMessageHandler],
  ['cip103_prepareExecute', prepareExecuteHandler],
  ['cip103_prepareExecuteAndWait', prepareExecuteAndWaitHandler],
  ['cip103_ledgerApi', ledgerApiHandler],
  ['cip103_signTransaction', signTransactionHandler],
  ['cip103_submitTransaction', submitTransactionHandler],
  ['cip103_proposeTransaction', proposeTransactionHandler],
]);

/**
 * Checks whether a method name belongs to the CIP-0103 namespace.
 *
 * @param method - The RPC method name.
 * @returns True if the method is a CIP-0103 method.
 */
export function isCip103Method(method: string): method is Cip103Method {
  return method.startsWith('cip103_');
}

/**
 * Routes a CIP-0103 request to its registered handler and normalizes thrown
 * errors into CIP-0103-specific errors.
 *
 * @param origin - The dApp origin associated with the request.
 * @param request - The CIP-0103 request.
 * @returns The handler result.
 */
export async function routeCip103Request(
  origin: string,
  request: Cip103Request,
) {
  const observation = beginCip103Observation(origin, request.method);
  const handler = handlers.get(request.method);

  try {
    if (!handler) {
      throw new Cip103MethodNotFoundError(request.method);
    }

    const result = await handler(request, { origin });
    await observeCip103Success(observation);
    return result;
  } catch (error) {
    const cip103Error = toCip103Error(error);
    await observeCip103Failure(observation, cip103Error);
    throw cip103Error;
  }
}
