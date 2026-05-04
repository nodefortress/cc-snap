import { BigNumber } from 'ethers';

type AccountCall = {
  contract: string; // HexStruct resolves to a string in this context
  contractFuncName: string;
  contractCallData: string[];
  recipient?: string;
  amount?: string;
};

type AccountCalls = Record<string, AccountCall[]> | null;

export type Transaction = {
  updateId: string; // in hex
  txnType: string;
  chainId: string; // in hex
  senderAddress: string; // in hex
  contractAddress: string; // in hex
  executionStatus: TransactionStatus | string;
  finalityStatus: TransactionStatus | string;
  failureReason: string;
  actualFee: string | null;
  maxFee: string | null;
  effectiveAt: number;
  accountCalls: AccountCalls;
  version: number;
  dataVersion: string;
  amuletTransferred: string;
  balanceChanges: any;
};

type TransferOfferInterfaceViewTransfer = {
  sender: string;
  receiver: string;
  amount: string;
  instrumentId: any;
  requestedAt: string;
  executeBefore: string;
  inputHoldingCids: string[];
  meta: object;
};

type TransferOfferInterfaceView = {
  originalInstructionCid: string | null;
  transfer: TransferOfferInterfaceViewTransfer;
  status: object;
  meta: object;
};

type TransferOfferAction = {
  preparedTx: any;
  instrument: any;
  command: any;
};

export type TransferOffer = {
  contractId: string;
  activeContract: any;
  interfaceViewValue: TransferOfferInterfaceView;
  accept?: TransferOfferAction;
  reject?: TransferOfferAction;
  withdraw?: TransferOfferAction;
};

export type Account = {
  address: string;
  publicKey: string;
  upgradeRequired: boolean;
  deployRequired: boolean;
  isDeployed: boolean;
  transferPreapproved?: boolean;
  mergeDelegationCreated?: boolean;
  chainId: string;
  addressIndex: number;
  accountName: string;
  visibility?: boolean;
};

export type Network = {
  name: string;
  chainId: string;
};

export interface Erc20Token {
  instrumentAdmin: string;
  id: string;
  name: string;
  symbol: string;
  decimals: number;
  chainId: string;
  /**
   * True iff this is the network's native (Amulet) token — used for
   * traffic/fees and shown first in balance lists. Set by the snap from
   * wallet-api `/token/native` so the right admin is picked per
   * environment (devnet/testnet/mainnet).
   */
  isNative?: boolean;
}

export interface Erc20TokenBalance extends Erc20Token {
  amount: BigNumber;
  usdPrice?: number;
}

export enum TransactionStatus { // for retrieving txn from Starknet feeder gateway
  NOT_RECEIVED = 'NOT_RECEIVED',
  RECEIVED = 'RECEIVED',
  ACCEPTED_ON_L2 = 'ACCEPTED_ON_L2',
  ACCEPTED_ON_L1 = 'ACCEPTED_ON_L1',
  REJECTED = 'REJECTED',
  REVERTED = 'REVERTED',
  SUCCEEDED = 'SUCCEEDED',
}

export enum ContractFuncName {
  Upgrade = 'upgrade',
  Transfer = 'transfer',
}

export enum BalanceType {
  Spendable = 'spendable',
  Total = 'total',
}

// Define the type for your token balances
export interface TokenBalance {
  balance: BigNumber;
}

export enum FeeToken {
  CC = 'CC',
}

export enum FeeTokenUnit {
  CC = 'CC',
}

export type Locale = Record<
  string,
  {
    message: string;
  }
>;

export type Translator = (
  key: string,
  ...args: (string | undefined)[]
) => string;

export type FeeEstimate = {
  fee: string;
};

export type CacheContent<Data> = {
  expiredAt: number;
  data: Data;
};

export type Cip103AuditLogEntry = {
  id: string;
  timestamp: string;
  origin?: string;
  method?: string;
  action?: string;
  status?: 'approved' | 'rejected' | 'pending' | 'info' | string;
  description?: string;
  networkChainId?: string;
  accountAddress?: string;
  metadata?: Record<string, unknown>;
};
