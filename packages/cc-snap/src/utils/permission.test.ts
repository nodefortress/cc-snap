import { Config } from '../config';
import { SnapEnv } from './constants';
import {
  CIP103_METHOD_PREFIX,
  originPermissions,
  validateOrigin,
  RpcMethod,
} from './permission';

describe('validateOrigin', () => {
  const walletUIDappPermissions = Array.from(
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    originPermissions.get('https://ccsnap.io')!,
  );
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  const publicPermissions = Array.from(originPermissions.get('*')!);
  const restrictedPermissions = [
    RpcMethod.DeployAccount,
    RpcMethod.GetTransactions,
    RpcMethod.UpgradeAccContract,
    RpcMethod.ReadContract,
    RpcMethod.GetStoredErc20Tokens,
    RpcMethod.AddAccount,
    RpcMethod.SwitchAccount,
  ];

  describe("Wallet UI Dapp's origin validation", () => {
    walletUIDappPermissions.forEach((method: string) => {
      it(`should pass the validation with a valid Wallet UI Dapp's origin and a whitelisted method: ${method}`, () => {
        expect(() => validateOrigin('https://ccsnap.io', method)).not.toThrow();
      });
    });
  });

  describe('Public permissions validation', () => {
    publicPermissions.forEach((method: string) => {
      it(`should pass the validation with any origin and a whitelisted method: ${method}`, () => {
        expect(() => validateOrigin('https://any.io', method)).not.toThrow();
      });
    });
  });

  describe('Restricted permissions validation', () => {
    restrictedPermissions.forEach((method: string) => {
      it(`should throw 'Permission denied' if the method is restricted for public: ${method}`, () => {
        expect(() => validateOrigin('https://any.io', method)).toThrow(
          'Permission denied',
        );
      });
    });
  });

  describe('CIP-0103 method validation', () => {
    it('should allow cip103_* methods for any non-empty origin', () => {
      expect(() =>
        validateOrigin('https://any.io', `${CIP103_METHOD_PREFIX}discover`),
      ).not.toThrow();
      expect(() =>
        validateOrigin('https://ccsnap.io', `${CIP103_METHOD_PREFIX}connect`),
      ).not.toThrow();
    });

    it('should still require a non-empty origin for cip103_* methods', () => {
      expect(() =>
        validateOrigin('', `${CIP103_METHOD_PREFIX}discover`),
      ).toThrow('Origin not found');
    });
  });

  it('throw a `Permission denied` if the method is not exist.', () => {
    expect(() => validateOrigin('https://any.io', 'method_not_exist')).toThrow(
      'Permission denied',
    );
    expect(() =>
      validateOrigin('https://ccsnap.io', 'method_not_exist'),
    ).toThrow('Permission denied');
  });

  it('throw a `Origin not found` if the orgin is not given or empty.', () => {
    expect(() => validateOrigin('', 'method_not_exist')).toThrow(
      'Origin not found',
    );
  });

  describe('localhost origin handling', () => {
    if (Config.snapEnv === SnapEnv.Prod) {
      it('should not allow localhost origin in production environment', () => {
        // In production, localhost should not have extended permissions
        expect(originPermissions.has('http://localhost:3000')).toBe(false);

        // Localhost should only have public permissions, not wallet UI permissions
        expect(() =>
          validateOrigin('http://localhost:3000', RpcMethod.DeployAccount),
        ).toThrow('Permission denied');
      });
    } else {
      it('should allow localhost origin in non-production environments', () => {
        // In non-production, localhost should have extended permissions
        expect(originPermissions.has('http://localhost:3000')).toBe(true);

        // Localhost should have wallet UI permissions
        expect(() =>
          validateOrigin('http://localhost:3000', RpcMethod.DeployAccount),
        ).not.toThrow();
      });
    }
  });
});
