import { UnauthorizedError } from '@metamask/snaps-sdk';

import { CIP103_METHOD_PREFIX } from '../cip103';
import { Config } from '../config';
import { SnapEnv } from './constants';

export enum RpcMethod {
  GetPreferences = 'canton_getPreferences',
  ExtractPublicKey = 'canton_extractPublicKey',
  GetCurrentNetwork = 'canton_getCurrentNetwork',
  GetStoredNetworks = 'canton_getStoredNetworks',
  SwitchNetwork = 'canton_switchNetwork',
  AddErc20Token = 'canton_addErc20Token',
  RecoverAccounts = 'canton_recoverAccounts',
  ExecuteTxn = 'canton_executeTxn',
  GetDeploymentData = 'canton_getDeploymentData',
  CreateTransfer = 'canton_createTransfer',
  SignMessage = 'canton_signMessage',
  SignTransaction = 'canton_signTransaction',
  SignDeployAccountTransaction = 'canton_signDeployAccountTransaction',
  GetCurrentAccount = 'canton_getCurrentAccount',
  ListAccounts = 'canton_listAccounts',

  SetAccountName = 'canton_setAccountName',
  SwitchAccount = 'canton_switchAccount',
  AddAccount = 'canton_addAccount',
  CreateAccount = 'canton_createAccount',
  DisplayPrivateKey = 'canton_displayPrivateKey',
  GetErc20TokenBalance = 'canton_getErc20TokenBalance',
  GetAllBalances = 'canton_getAllBalances',
  GetTransactionStatus = 'canton_getTransactionStatus',
  EstimateFee = 'canton_estimateFee',
  VerifySignedMessage = 'canton_verifySignedMessage',
  DeployAccount = 'canton_deployAccount',
  GetTransactions = 'canton_getTransactions',
  UpgradeAccContract = 'canton_upgradeAccContract',
  ReadContract = 'canton_getValue',
  GetStoredErc20Tokens = 'canton_getStoredErc20Tokens',
  Ping = 'ping',
  GetOffers = 'canton_getOffers',
}
// RpcMethod that are allowed to be called by any origin
const publicPermissions = [
  RpcMethod.ExtractPublicKey,
  RpcMethod.ListAccounts,
  RpcMethod.GetCurrentNetwork,
  RpcMethod.GetStoredNetworks,
  RpcMethod.SwitchNetwork,
  RpcMethod.AddErc20Token,
  RpcMethod.RecoverAccounts,
  RpcMethod.ExecuteTxn,
  RpcMethod.GetDeploymentData,
  RpcMethod.SignMessage,
  RpcMethod.SignTransaction,
  RpcMethod.SignDeployAccountTransaction,
  RpcMethod.CreateAccount,
  RpcMethod.GetCurrentAccount,
  RpcMethod.DisplayPrivateKey,
  RpcMethod.GetErc20TokenBalance,
  RpcMethod.GetAllBalances,
  RpcMethod.GetTransactionStatus,
  RpcMethod.EstimateFee,
  RpcMethod.VerifySignedMessage,
  RpcMethod.Ping,
  RpcMethod.CreateTransfer,
  RpcMethod.GetOffers,
];
// RpcMethod that are restricted to be called by wallet UI origins
const walletUIDappPermissions = publicPermissions.concat([
  RpcMethod.GetPreferences,
  RpcMethod.DeployAccount,
  RpcMethod.GetTransactions,
  RpcMethod.UpgradeAccContract,
  RpcMethod.ReadContract,
  RpcMethod.GetStoredErc20Tokens,
  RpcMethod.AddAccount,
  RpcMethod.SwitchAccount,
  RpcMethod.SetAccountName,
]);

const publicPermissionsSet = new Set(publicPermissions);
const walletUIDappPermissionsSet = new Set(walletUIDappPermissions);

export const walletUIDappOrigins = [
  'https://ccsnap.io',
  'https://www.ccsnap.io',
];

// Only allow localhost origin in non-production environments
if (Config.snapEnv !== SnapEnv.Prod) {
  walletUIDappOrigins.push('http://localhost:3000');
}

export const originPermissions = new Map<string, Set<string>>([]);
for (const origin of walletUIDappOrigins) {
  originPermissions.set(origin, walletUIDappPermissionsSet);
}
originPermissions.set('*', publicPermissionsSet);

/**
 * CIP-0103 methods are routed internally by the snap and should be callable by
 * any dApp origin. MetaMask Snaps does not maintain a method-name allowlist in
 * the manifest for endowment:rpc; all dapp RPC methods are forwarded to
 * onRpcRequest and validated here.
 */
function isCip103Method(method: string): boolean {
  return method.startsWith(CIP103_METHOD_PREFIX);
}

/**
 * Validate the origin and method pair.
 * If the origin is not found or the method is not allowed, throw an error.
 *
 * @param origin - The origin of the request.
 * @param method - The method of the request.
 * @throws {UnauthorizedError} If the origin is not found or the method is not allowed.
 */
export function validateOrigin(origin: string, method: string): void {
  if (!origin) {
    // eslint-disable-next-line @typescript-eslint/no-throw-literal
    throw new UnauthorizedError('Origin not found');
  }

  if (isCip103Method(method)) {
    return;
  }

  // As public permissions are a subset of wallet UI Dapp permissions,
  // If the origin and method pair are not in the wallet UI Dapp permissions,
  // then fallback and validate whether it hits the common permission.
  if (
    !originPermissions.get(origin)?.has(method) &&
    !originPermissions.get('*')?.has(method)
  ) {
    // eslint-disable-next-line @typescript-eslint/no-throw-literal
    throw new UnauthorizedError(`Permission denied`);
  }
}
