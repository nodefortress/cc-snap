import type { Json } from '@metamask/snaps-sdk';
import {
  InternalError,
  InvalidInputError,
  InvalidParamsError,
  InvalidRequestError,
  MethodNotFoundError,
  ParseError,
  ResourceNotFoundError,
  ResourceUnavailableError,
  UnauthorizedError,
  UserRejectedRequestError,
} from '@metamask/snaps-sdk';

export enum Cip103ErrorCode {
  UserRejected = 4001,
  Unauthorized = 4100,
  UnsupportedMethod = 4200,
  InvalidRequest = -32600,
  MethodNotFound = -32601,
  InvalidParams = -32602,
  Internal = -32603,
  ResourceUnavailable = -32002,
  ResourceNotFound = -32004,
}

export type Cip103ErrorData = Record<string, Json | undefined>;

export class Cip103Error extends Error {
  code: number;

  data?: Cip103ErrorData;

  constructor(
    message: string,
    code = Cip103ErrorCode.Internal,
    data?: Cip103ErrorData,
  ) {
    super(message);
    this.name = 'Cip103Error';
    this.code = code;
    this.data = data;
  }
}

export class Cip103InvalidRequestError extends Cip103Error {
  constructor(message = 'Invalid CIP-0103 request', data?: Cip103ErrorData) {
    super(message, Cip103ErrorCode.InvalidRequest, data);
    this.name = 'Cip103InvalidRequestError';
  }
}

export class Cip103InvalidParamsError extends Cip103Error {
  constructor(
    message = 'Invalid CIP-0103 request parameters',
    data?: Cip103ErrorData,
  ) {
    super(message, Cip103ErrorCode.InvalidParams, data);
    this.name = 'Cip103InvalidParamsError';
  }
}

export class Cip103UnauthorizedError extends Cip103Error {
  constructor(
    message = 'Unauthorized CIP-0103 request',
    data?: Cip103ErrorData,
  ) {
    super(message, Cip103ErrorCode.Unauthorized, data);
    this.name = 'Cip103UnauthorizedError';
  }
}

export class Cip103UserRejectedRequestError extends Cip103Error {
  constructor(
    message = 'User rejected the CIP-0103 request',
    data?: Cip103ErrorData,
  ) {
    super(message, Cip103ErrorCode.UserRejected, data);
    this.name = 'Cip103UserRejectedRequestError';
  }
}

export class Cip103InternalError extends Cip103Error {
  constructor(message = 'Internal CIP-0103 error', data?: Cip103ErrorData) {
    super(message, Cip103ErrorCode.Internal, data);
    this.name = 'Cip103InternalError';
  }
}

export class Cip103MethodNotFoundError extends Cip103Error {
  constructor(method: string, data?: Cip103ErrorData) {
    super(
      `Unsupported CIP-0103 method: ${method}`,
      Cip103ErrorCode.MethodNotFound,
      {
        method,
        ...data,
      },
    );
    this.name = 'Cip103MethodNotFoundError';
  }
}

export class Cip103UnsupportedMethodError extends Cip103Error {
  constructor(method: string, data?: Cip103ErrorData) {
    super(
      `Unsupported CIP-0103 method: ${method}`,
      Cip103ErrorCode.UnsupportedMethod,
      {
        method,
        ...data,
      },
    );
    this.name = 'Cip103UnsupportedMethodError';
  }
}

export class Cip103MethodNotImplementedError extends Cip103UnsupportedMethodError {
  constructor(method: string, data?: Cip103ErrorData) {
    super(method, data);
    this.message = `CIP-0103 method not implemented: ${method}`;
    this.name = 'Cip103MethodNotImplementedError';
  }
}

/**
 * Determines whether a thrown value is already a CIP-0103 error.
 *
 * @param error - The thrown value to inspect.
 * @returns True if the value is a CIP-0103 error.
 */
export function isCip103Error(error: unknown): error is Cip103Error {
  return error instanceof Cip103Error;
}

/**
 * Extracts a usable message from an unknown error value.
 *
 * @param error - The thrown value.
 * @param fallback - The fallback message.
 * @returns The resolved message.
 */
function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

/**
 * Converts arbitrary internal or Snap SDK errors into CIP-0103 errors with
 * deterministic codes and safe messages.
 *
 * @param error - The thrown value to normalize.
 * @returns A normalized CIP-0103 error.
 */
export function toCip103Error(error: unknown): Cip103Error {
  if (isCip103Error(error)) {
    return error;
  }

  if (error instanceof MethodNotFoundError) {
    const method =
      typeof (error as { data?: { method?: unknown } }).data?.method ===
      'string'
        ? ((error as { data?: { method?: string } }).data?.method as string)
        : 'unknown';

    return new Cip103MethodNotFoundError(method);
  }

  if (error instanceof UnauthorizedError) {
    return new Cip103UnauthorizedError(
      getErrorMessage(error, 'Unauthorized CIP-0103 request'),
    );
  }

  if (error instanceof UserRejectedRequestError) {
    return new Cip103UserRejectedRequestError(
      getErrorMessage(error, 'User rejected the CIP-0103 request'),
    );
  }

  if (
    error instanceof InvalidParamsError ||
    error instanceof InvalidInputError
  ) {
    return new Cip103InvalidParamsError(
      getErrorMessage(error, 'Invalid CIP-0103 request parameters'),
    );
  }

  if (error instanceof InvalidRequestError || error instanceof ParseError) {
    return new Cip103InvalidRequestError(
      getErrorMessage(error, 'Invalid CIP-0103 request'),
    );
  }

  if (error instanceof ResourceUnavailableError) {
    return new Cip103Error(
      getErrorMessage(error, 'CIP-0103 resource unavailable'),
      Cip103ErrorCode.ResourceUnavailable,
    );
  }

  if (error instanceof ResourceNotFoundError) {
    return new Cip103Error(
      getErrorMessage(error, 'CIP-0103 resource not found'),
      Cip103ErrorCode.ResourceNotFound,
    );
  }

  if (error instanceof InternalError) {
    return new Cip103InternalError();
  }

  return new Cip103InternalError();
}
