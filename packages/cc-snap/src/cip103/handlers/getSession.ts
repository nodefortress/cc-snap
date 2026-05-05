import { Cip103InvalidParamsError } from '../errors';
import { sessionManager } from '../session-manager';
import type { Cip103GetSessionResult, Cip103Handler } from '../types';

/**
 * Validates the cip103_getSession params payload.
 *
 * @param params - The raw request params.
 */
function assertGetSessionParams(
  params: unknown,
): asserts params is Record<string, never> | undefined {
  if (params === undefined) {
    return;
  }

  if (!params || Array.isArray(params) || typeof params !== 'object') {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getSession params must be an object',
    );
  }

  if (Object.keys(params).length > 0) {
    throw new Cip103InvalidParamsError(
      'CIP-0103 getSession params must be empty',
    );
  }
}

/**
 * Returns the active authorized session for the requesting origin.
 *
 * @param request - The incoming CIP-0103 getSession request.
 * @param context - The CIP-0103 handler context.
 * @returns The active session payload.
 */
export const getSessionHandler: Cip103Handler = async (request, context) => {
  assertGetSessionParams(request.params);

  const session = await sessionManager.requireScope(
    context.origin,
    'session:read',
  );

  const result: Cip103GetSessionResult = {
    session,
  };

  return result;
};
