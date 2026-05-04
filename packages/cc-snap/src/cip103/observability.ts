import { v4 as uuidv4 } from 'uuid';

import { logger } from '../utils/logger';
import { auditLog } from './audit-log';
import type { Cip103Error } from './errors';
import type { Cip103Method } from './types';

export type Cip103RequestObservation = {
  requestId: string;
  origin: string;
  method: Cip103Method;
  startedAt: number;
  timestamp: string;
};

export type Cip103ObservationSuccess = {
  requestId: string;
  durationMs: number;
};

export type Cip103ObservationFailure = Cip103ObservationSuccess & {
  errorCode?: number;
  errorMessage: string;
};

const AUDITED_METHODS: Cip103Method[] = [
  'cip103_connect',
  'cip103_getSession',
  'cip103_disconnect',
  'cip103_requestAccounts',
  'cip103_signMessage',
  'cip103_signTransaction',
  'cip103_submitTransaction',
  'cip103_proposeTransaction',
];

/**
 * Determines whether a CIP-0103 method should be persisted in the audit log.
 *
 * @param method - The CIP-0103 method name.
 * @returns Whether the method is audit-worthy.
 */
function shouldAuditMethod(method: Cip103Method): boolean {
  return AUDITED_METHODS.includes(method);
}

/**
 * Type guard for normalized CIP-0103-like errors.
 *
 * @param error - The unknown error value.
 * @returns Whether the value exposes a numeric code.
 */
function isCip103ErrorLike(error: unknown): error is Cip103Error {
  return Boolean(
    error &&
      typeof error === 'object' &&
      'code' in error &&
      typeof (error as { code?: unknown }).code === 'number',
  );
}

/**
 * Extracts a safe error message for observability records.
 *
 * @param error - The unknown error value.
 * @returns The resolved message.
 */
function getErrorMessage(error: unknown): string {
  if (
    error &&
    typeof error === 'object' &&
    'message' in error &&
    typeof (error as { message?: unknown }).message === 'string'
  ) {
    return (error as { message: string }).message;
  }

  return 'Internal CIP-0103 error';
}

/**
 * Creates a request-scoped observation context for a CIP-0103 RPC call.
 * The generated requestId is safe to persist and include in logs.
 *
 * @param origin - The requesting dApp origin.
 * @param method - The CIP-0103 RPC method.
 * @returns The observation context.
 */
export function beginCip103Observation(
  origin: string,
  method: Cip103Method,
): Cip103RequestObservation {
  const observation: Cip103RequestObservation = {
    requestId: uuidv4(),
    origin,
    method,
    startedAt: Date.now(),
    timestamp: new Date().toISOString(),
  };

  logger.info(
    JSON.stringify({
      component: 'cip103',
      event: 'request.started',
      requestId: observation.requestId,
      origin,
      method,
      timestamp: observation.timestamp,
    }),
  );

  return observation;
}

/**
 * Records a successful CIP-0103 request outcome using structured logs and,
 * for sensitive methods, the persistent audit log.
 *
 * @param observation - The request observation context.
 * @returns The safe request metadata.
 */
export async function observeCip103Success(
  observation: Cip103RequestObservation,
): Promise<Cip103ObservationSuccess> {
  const result = {
    requestId: observation.requestId,
    durationMs: Date.now() - observation.startedAt,
  };

  logger.info(
    JSON.stringify({
      component: 'cip103',
      event: 'request.succeeded',
      requestId: observation.requestId,
      origin: observation.origin,
      method: observation.method,
      durationMs: result.durationMs,
    }),
  );

  if (shouldAuditMethod(observation.method)) {
    await auditLog.record({
      id: observation.requestId,
      timestamp: observation.timestamp,
      origin: observation.origin,
      method: observation.method,
      action: 'request.completed',
      status: 'approved',
      description: `CIP-0103 request approved: ${observation.method}`,
      metadata: {
        requestId: observation.requestId,
        durationMs: result.durationMs,
      },
    });
  }

  return result;
}

/**
 * Records a failed CIP-0103 request outcome using structured logs and,
 * for sensitive methods, the persistent audit log.
 *
 * @param observation - The request observation context.
 * @param error - The normalized or raw request failure.
 * @returns The safe request metadata.
 */
export async function observeCip103Failure(
  observation: Cip103RequestObservation,
  error: unknown,
): Promise<Cip103ObservationFailure> {
  const result: Cip103ObservationFailure = {
    requestId: observation.requestId,
    durationMs: Date.now() - observation.startedAt,
    errorCode: isCip103ErrorLike(error) ? error.code : undefined,
    errorMessage: getErrorMessage(error),
  };

  logger.warn(
    JSON.stringify({
      component: 'cip103',
      event: 'request.failed',
      requestId: observation.requestId,
      origin: observation.origin,
      method: observation.method,
      durationMs: result.durationMs,
      errorCode: result.errorCode,
      errorMessage: result.errorMessage,
    }),
  );

  if (shouldAuditMethod(observation.method)) {
    await auditLog.record({
      id: observation.requestId,
      timestamp: observation.timestamp,
      origin: observation.origin,
      method: observation.method,
      action: 'request.failed',
      status: 'rejected',
      description: `CIP-0103 request rejected: ${observation.method}`,
      metadata: {
        requestId: observation.requestId,
        durationMs: result.durationMs,
        ...(result.errorCode === undefined
          ? {}
          : { errorCode: result.errorCode }),
      },
    });
  }

  return result;
}

export { AUDITED_METHODS };
