import { Cip103InvalidParamsError, Cip103InvalidRequestError } from '../errors';
import { toOpenRpcWalletAccount } from '../openrpc';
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
      'CIP-0103 getPrimaryAccount params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getPrimaryAccount params must be empty',
    );
  }
}

export const getPrimaryAccountHandler: Cip103Handler = async (
  request,
  context,
) => {
  assertEmptyParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'accounts:read',
  );
  const state = await getCip103State();
  const account = state.accContracts
    .filter((candidate) => {
      const matchesAuthorizedAddress = session.accountAddresses.includes(
        candidate.address,
      );
      const matchesSessionNetwork =
        !session.networkChainId || candidate.chainId === session.networkChainId;

      return matchesAuthorizedAddress && matchesSessionNetwork;
    })
    .sort((a, b) => a.addressIndex - b.addressIndex)[0];

  if (!account) {
    throw new Cip103InvalidRequestError(
      'No primary CIP-0103 account is available for this session',
      { origin: context.origin },
    );
  }

  return toOpenRpcWalletAccount(account, true);
};
