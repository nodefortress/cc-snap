import {
  InternalError,
  InvalidParamsError,
  InvalidRequestError,
  MethodNotFoundError,
  ResourceNotFoundError,
  ResourceUnavailableError,
  UnauthorizedError,
  UserRejectedRequestError,
} from '@metamask/snaps-sdk';

import {
  Cip103Error,
  Cip103ErrorCode,
  Cip103InternalError,
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103MethodNotFoundError,
  Cip103UnauthorizedError,
  Cip103UserRejectedRequestError,
  isCip103Error,
  toCip103Error,
} from './errors';

describe('cip103 error handling', () => {
  describe('isCip103Error', () => {
    it('returns true for CIP-0103 errors', () => {
      expect(isCip103Error(new Cip103Error('boom'))).toBe(true);
    });

    it('returns false for non-CIP-0103 errors', () => {
      expect(isCip103Error(new Error('boom'))).toBe(false);
    });
  });

  describe('toCip103Error', () => {
    it('returns the same instance for an existing CIP-0103 error', () => {
      const error = new Cip103InvalidRequestError('bad request');

      expect(toCip103Error(error)).toBe(error);
    });

    it('maps MethodNotFoundError to Cip103MethodNotFoundError', () => {
      const error = new MethodNotFoundError({ method: 'cip103_connect' });
      const mapped = toCip103Error(error);

      expect(mapped).toBeInstanceOf(Cip103MethodNotFoundError);
      expect(mapped.code).toBe(Cip103ErrorCode.MethodNotFound);
      expect(mapped.message).toBe(
        'Unsupported CIP-0103 method: cip103_connect',
      );
    });

    it('maps UnauthorizedError to Cip103UnauthorizedError', () => {
      const mapped = toCip103Error(new UnauthorizedError('denied'));

      expect(mapped).toBeInstanceOf(Cip103UnauthorizedError);
      expect(mapped.code).toBe(Cip103ErrorCode.Unauthorized);
      expect(mapped.message).toBe('denied');
    });

    it('maps UserRejectedRequestError to Cip103UserRejectedRequestError', () => {
      const mapped = toCip103Error(new UserRejectedRequestError('nope'));

      expect(mapped).toBeInstanceOf(Cip103UserRejectedRequestError);
      expect(mapped.code).toBe(Cip103ErrorCode.UserRejected);
      expect(mapped.message).toBe('nope');
    });

    it('maps InvalidParamsError to Cip103InvalidParamsError', () => {
      const mapped = toCip103Error(new InvalidParamsError('bad params'));

      expect(mapped).toBeInstanceOf(Cip103InvalidParamsError);
      expect(mapped.code).toBe(Cip103ErrorCode.InvalidParams);
      expect(mapped.message).toBe('bad params');
    });

    it('maps InvalidRequestError to Cip103InvalidRequestError', () => {
      const mapped = toCip103Error(new InvalidRequestError('bad request'));

      expect(mapped).toBeInstanceOf(Cip103InvalidRequestError);
      expect(mapped.code).toBe(Cip103ErrorCode.InvalidRequest);
      expect(mapped.message).toBe('bad request');
    });

    it('maps ResourceUnavailableError to a CIP-0103 resource unavailable error', () => {
      const mapped = toCip103Error(new ResourceUnavailableError('busy'));

      expect(mapped).toBeInstanceOf(Cip103Error);
      expect(mapped.code).toBe(Cip103ErrorCode.ResourceUnavailable);
      expect(mapped.message).toBe('busy');
    });

    it('maps ResourceNotFoundError to a CIP-0103 resource not found error', () => {
      const mapped = toCip103Error(new ResourceNotFoundError('missing'));

      expect(mapped).toBeInstanceOf(Cip103Error);
      expect(mapped.code).toBe(Cip103ErrorCode.ResourceNotFound);
      expect(mapped.message).toBe('missing');
    });

    it('maps InternalError to Cip103InternalError', () => {
      const mapped = toCip103Error(new InternalError('internal'));

      expect(mapped).toBeInstanceOf(Cip103InternalError);
      expect(mapped.code).toBe(Cip103ErrorCode.Internal);
      expect(mapped.message).toBe('Internal CIP-0103 error');
    });

    it('maps unknown errors to a generic internal CIP-0103 error', () => {
      const mapped = toCip103Error(new Error('unexpected'));

      expect(mapped).toBeInstanceOf(Cip103InternalError);
      expect(mapped.code).toBe(Cip103ErrorCode.Internal);
      expect(mapped.message).toBe('Internal CIP-0103 error');
    });
  });
});
