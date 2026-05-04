import {
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import type { sessionManager } from '../session-manager';
import type { getCip103State } from '../state';

/**
 * Resolve the snap account that the authenticated session is allowed to use.
 *
 * Used by handlers that need to bind a CIP-0103 request to a single
 * authorized Canton party — currently `prepareExecute`, `prepareExecuteAndWait`,
 * and `ledgerApi`. The `contextLabel` is interpolated into thrown error
 * messages so observers can tell which handler tripped.
 *
 * @param state - Cached snap state for the session.
 * @param session - Active CIP-0103 session.
 * @param contextLabel - Short human-readable handler name.
 * @returns The resolved account and its fingerprinted partyId.
 */
export function resolveAuthorizedAccount(
  state: Awaited<ReturnType<typeof getCip103State>>,
  session: Awaited<ReturnType<typeof sessionManager.requireScope>>,
  contextLabel: string,
) {
  const accountAddress = session.accountAddresses[0];

  if (!accountAddress) {
    throw new Cip103InvalidRequestError(
      `Unable to resolve a CIP-0103 ${contextLabel} account for this session`,
      { origin: session.origin },
    );
  }

  const account = state.accContracts.find(
    (candidate) =>
      candidate.address === accountAddress &&
      (!session.networkChainId || candidate.chainId === session.networkChainId),
  );

  if (!account) {
    throw new Cip103InvalidRequestError(
      `Unable to resolve the requested CIP-0103 ${contextLabel} account on the authorized network`,
      { origin: session.origin, accountAddress },
    );
  }

  const partyId = account.partyId ?? account.address;

  if (!partyId.includes('::')) {
    throw new Cip103UnauthorizedError(
      'The authorized CIP-0103 account is missing a Canton partyId fingerprint',
      {
        origin: session.origin,
        accountAddress: account.address,
        partyId,
      },
    );
  }

  return { account, partyId };
}
