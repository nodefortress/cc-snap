import { CIP103_DEFAULT_SCOPES, CIP103_SUPPORTED_SCOPES } from '../constants';
import { dialogService } from '../dialog-service';
import { Cip103InvalidParamsError, Cip103InvalidRequestError } from '../errors';
import { eventBus } from '../event-bus';
import { toOpenRpcConnectResult } from '../openrpc';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import type {
  Cip103ConnectParams,
  Cip103Handler,
  Cip103Scope,
  Cip103Session,
} from '../types';

/**
 * Validates the cip103_connect params payload.
 *
 * @param params - The raw request params.
 */
function assertConnectParams(
  params: unknown,
): asserts params is Cip103ConnectParams | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 connect params must be an object',
    );
  }

  const typedParams = params as Record<string, unknown>;

  if (
    typedParams.networkChainId !== undefined &&
    typeof typedParams.networkChainId !== 'string'
  ) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 connect networkChainId must be a string',
    );
  }

  if (typedParams.scopes !== undefined) {
    if (!Array.isArray(typedParams.scopes)) {
      throw new Cip103InvalidParamsError(
        'CIP-0103 connect scopes must be an array',
      );
    }

    for (const scope of typedParams.scopes) {
      if (typeof scope !== 'string') {
        throw new Cip103InvalidParamsError(
          'CIP-0103 connect scopes must contain only strings',
        );
      }

      if (!CIP103_SUPPORTED_SCOPES.includes(scope as Cip103Scope)) {
        throw new Cip103InvalidParamsError(
          `Unsupported CIP-0103 scope requested: ${scope}`,
          { scope },
        );
      }
    }
  }
}

/**
 * Normalizes requested scopes by adding defaults and removing duplicates.
 *
 * @param scopes - The requested scopes.
 * @returns The normalized scope list.
 */
function normalizeRequestedScopes(scopes?: Cip103Scope[]): Cip103Scope[] {
  return [...new Set([...CIP103_DEFAULT_SCOPES, ...(scopes ?? [])])];
}

/**
 * Resolves account addresses relevant to the requested network.
 *
 * @param session - The existing session, if any.
 * @param networkChainId - The requested network chain ID.
 * @param state - The current snap state.
 * @returns The matching account addresses.
 */
function getRequestedAccountAddresses(
  session: Cip103Session | null,
  networkChainId: string,
  state: Awaited<ReturnType<typeof getCip103State>>,
): string[] {
  const matchingAddresses = state.accContracts
    .filter((account) => account.chainId === networkChainId)
    .map((account) => account.address);

  if (matchingAddresses.length > 0) {
    return [...new Set(matchingAddresses)];
  }

  return session?.accountAddresses ?? [];
}

/**
 * Establishes or updates a CIP-0103 session for a requesting dApp origin.
 *
 * @param request - The incoming CIP-0103 connect request.
 * @param context - The CIP-0103 handler context.
 * @returns The connected session payload.
 */
export const connectHandler: Cip103Handler<Cip103ConnectParams> = async (
  request,
  context,
) => {
  if (!context.origin.trim()) {
    throw new Cip103InvalidRequestError('CIP-0103 origin must be provided');
  }

  assertConnectParams(request.params);

  const state = await getCip103State();
  const existingSession = await sessionManager.getSession(context.origin);
  const networkChainId =
    request.params?.networkChainId ?? state.currentNetwork?.chainId;

  if (!networkChainId) {
    throw new Cip103InvalidRequestError(
      'Unable to resolve a network for the CIP-0103 connection request',
      { origin: context.origin },
    );
  }

  const requestedScopes = normalizeRequestedScopes(request.params?.scopes);
  const accountAddresses = getRequestedAccountAddresses(
    existingSession,
    networkChainId,
    state,
  );

  const requiresScopeExpansion = Boolean(
    existingSession &&
      requestedScopes.some((scope) => !existingSession.scopes.includes(scope)),
  );

  if (requiresScopeExpansion && existingSession) {
    await dialogService.confirmScopeExpansion({
      origin: context.origin,
      currentScopes: existingSession.scopes,
      requestedScopes,
      networkChainId,
      accountAddresses,
    });
  } else {
    await dialogService.confirmConnect({
      origin: context.origin,
      networkChainId,
      accountAddresses,
      scopes: requestedScopes,
    });
  }

  const session = await sessionManager.upsertSession({
    origin: context.origin,
    scopes: requestedScopes,
    networkChainId,
    accountAddresses,
    status: 'connected',
  });

  await eventBus.publish(
    existingSession ? 'cip103.sessionUpdated' : 'cip103.sessionCreated',
    context.origin,
    {
      accountAddresses: session.accountAddresses,
      networkChainId: session.networkChainId,
      scopes: session.scopes,
      status: session.status,
    },
    session.id,
  );

  return toOpenRpcConnectResult(session, state.currentNetwork);
};
