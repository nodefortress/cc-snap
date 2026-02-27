import { UnauthorizedError } from '@metamask/snaps-sdk';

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
  DeclareContract = 'canton_declareContract',
  GetDeploymentData = 'canton_getDeploymentData',
  CreateTransfer = 'canton_createTransfer',
  SignMessage = 'canton_signMessage',
  SignTransaction = 'canton_signTransaction',
  SignDeclareTransaction = 'canton_signDeclareTransaction',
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
  // GetStarkName = 'canton_getStarkName',
  GetAddressByStarkName = 'canton_getAddrFromStarkName',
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
  RpcMethod.DeclareContract,
  RpcMethod.GetDeploymentData,
  RpcMethod.SignMessage,
  RpcMethod.SignTransaction,
  RpcMethod.SignDeclareTransaction,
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
  // RpcMethod.GetStarkName,
  RpcMethod.GetAddressByStarkName,
  RpcMethod.ReadContract,
  RpcMethod.GetStoredErc20Tokens,
  RpcMethod.AddAccount,
  RpcMethod.SwitchAccount,
  RpcMethod.SetAccountName,
]);

const publicPermissionsSet = new Set(publicPermissions);
const walletUIDappPermissionsSet = new Set(walletUIDappPermissions);

const walletUIDappOrigins = ['https://ccsnap.io', 'https://www.ccsnap.io'];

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
