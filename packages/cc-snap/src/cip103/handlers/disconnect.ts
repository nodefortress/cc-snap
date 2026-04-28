import { dialogService } from '../dialog-service';
import { Cip103InvalidParamsError } from '../errors';
import { eventBus } from '../event-bus';
import { sessionManager } from '../session-manager';
import type { Cip103DisconnectResult, Cip103Handler } from '../types';

/**
 * Validates the cip103_disconnect params payload.
 *
 * @param params - The raw request params.
 */
function assertDisconnectParams(
  params: unknown,
): asserts params is Record<string, never> | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 disconnect params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 disconnect params must be empty',
    );
  }
}

/**
 * Disconnects the active CIP-0103 session for the requesting origin after
 * explicit user confirmation.
 *
 * @param request - The incoming CIP-0103 disconnect request.
 * @param context - The CIP-0103 handler context.
 * @returns Whether the session was disconnected.
 */
export const disconnectHandler: Cip103Handler = async (request, context) => {
  assertDisconnectParams(request.params);

  await sessionManager.requireScope(context.origin, 'session:disconnect');

  await dialogService.confirmDisconnect({
    origin: context.origin,
  });

  const disconnectedSession = await sessionManager.disconnectSession(
    context.origin,
  );

  await eventBus.publish(
    'cip103.sessionDisconnected',
    context.origin,
    {
      accountAddresses: disconnectedSession.accountAddresses,
      networkChainId: disconnectedSession.networkChainId,
      scopes: disconnectedSession.scopes,
      status: disconnectedSession.status,
    },
    disconnectedSession.id,
  );

  const result: Cip103DisconnectResult = {
    disconnected: true,
  };

  return result;
};
