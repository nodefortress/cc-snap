import type {
  RawCalldata,
  TransactionType as StarknetTransactionType,
} from 'starknet';
import type { Infer } from 'superstruct';

import type { TransactionStruct } from '../utils';

/* eslint-disable */
export type SnapState = {
  accContracts: AccContract[];
  erc20Tokens: Cip56Token[];
  networks: Network[];
  transactions: Transaction[];
  currentNetwork?: Network;
  transactionRequests?: TransactionRequest[];
  currentAccount?: Record<string, AccContract>;
  cip103?: {
    sessions: Record<
      string,
      {
        id: string;
        origin: string;
        version: number;
        createdAt: string;
        updatedAt: string;
        networkChainId?: string;
        accountAddresses: string[];
        scopes: string[];
        status: 'pending' | 'connected' | 'disconnected';
      }
    >;
    audit: {
      entries: {
        id: string;
        timestamp: string;
        origin: string;
        method?: string;
        action?: string;
        status?: 'approved' | 'rejected' | 'pending' | 'info' | string;
        description?: string;
        networkChainId?: string;
        accountAddress?: string;
        sessionId?: string;
        metadata?: Record<string, unknown>;
        previousEntryHash?: string;
        entryHash: string;
      }[];
    };
  };
};

export type TokenTransferData = {
  senderAddress: string;
  recipientAddress: string;
  amount: string;
  decimals: number;
  symbol: string;
};

export type FormattedCallData = {
  contractAddress: string;
  calldata?: string[];
  entrypoint: string;
  tokenTransferData?: TokenTransferData;
};

export type ResourceBounds = {
  l1_gas: { max_amount: string; max_price_per_unit: string };
  l1_data_gas?: { max_amount: string; max_price_per_unit: string };
  l2_gas: { max_amount: string; max_price_per_unit: string };
};

export type ResourceBoundsInBigInt = {
  l1_gas: { max_amount: bigint; max_price_per_unit: bigint };
  l1_data_gas?: { max_amount: bigint; max_price_per_unit: bigint };
  l2_gas: { max_amount: bigint; max_price_per_unit: bigint };
};

export type TransactionRequest = {
  id: string;
  interfaceId: string;
  type: StarknetTransactionType;
  signer: string;
  addressIndex: number;
  chainId: string;
  networkName: string;
  maxFee: string;
  calls: FormattedCallData[];
  selectedFeeToken: string;
  includeDeploy: boolean;
  resourceBounds?: ResourceBounds;
};

export type AccountMetaData = { accountName?: string };

export type AccContract = {
  addressSalt: string;
  publicKey: string; // in hex
  address: string; // in hex
  partyId?: string;
  addressIndex: number;
  derivationPath?: string;
  deployTxnHash?: string; // in hex
  chainId: string; // in hex
  isDeployed?: boolean;
  transferPreapproved?: boolean;
  mergeDelegationCreated?: boolean;
  upgradeRequired?: boolean;
  deployRequired?: boolean;
} & AccountMetaData;

export type Cip56Token = {
  id: string;
  address?: string;
  name: string;
  symbol: string;
  decimals: number;
  instrumentAdmin: string;
  chainId: string;
  /**
   * True iff this is the network's native (Amulet) token — the one used
   * for traffic/fees and shown first in balance lists. Resolved at runtime
   * from wallet-api's `/token/native` endpoint so the correct admin is
   * picked per environment (devnet/testnet/mainnet).
   */
  isNative?: boolean;
};

/**
 * Legacy ERC-20 token shape retained for existing Starknet-era RPC/UI tests.
 * New Canton token state should use `Cip56Token`.
 */
export type Erc20Token = {
  address: string;
  name: string;
  symbol: string;
  decimals: number;
  chainId: string;
};

export type Network = {
  name: string;
  chainId: string; // in hex
  baseUrl: string;
  nodeUrl: string;
  voyagerUrl?: string;
  accountClassHash: string; // in hex
  useOldAccounts?: boolean;
};

export enum TransactionType { // for sending txns via Starknet gateway
  DEPLOY = 'DEPLOY',
  DEPLOY_ACCOUNT = 'DEPLOY_ACCOUNT',
  INVOKE_FUNCTION = 'INVOKE_FUNCTION',
}

export enum VoyagerTransactionType { // for retrieving txns from Voyager
  DEPLOY = 'deploy',
  DEPLOY_ACCOUNT = 'deploy_account',
  INVOKE = 'invoke',
}

export enum TransactionStatus { // for retrieving txn from Starknet feeder gateway
  RECEIVED = 'RECEIVED',
  PENDING = 'PENDING',
  ACCEPTED_ON_L2 = 'ACCEPTED_ON_L2',
  ACCEPTED_ON_L1 = 'ACCEPTED_ON_L1',
  NOT_RECEIVED = 'NOT_RECEIVED',
  REJECTED = 'REJECTED',
  REVERTED = 'REVERTED',
}

export enum FinailityStatus {
  PENDING = 'PENDING',
  ACCEPTED_ON_L2 = 'ACCEPTED_ON_L2',
  ACCEPTED_ON_L1 = 'ACCEPTED_ON_L1',
  NOT_RECEIVED = 'NOT_RECEIVED',
}

export enum ExecutionStatus {
  SUCCEEDED = 'SUCCEEDED',
  REVERTED = 'REVERTED',
  REJECTED = 'REJECTED',
}

export enum TransactionStatusType { // for retrieving txn from StarkNet feeder gateway
  FINALITY = 'finalityStatus',
  EXECUTION = 'executionStatus',
  DEPRECATION = 'status',
}

export type TranscationAccountCall = {
  contract: string;
  contractFuncName: string;
  contractCallData: string[];
  recipient?: string;
  amount?: string;
};

export type LegacyTransaction = {
  txnHash: string; // in hex
  txnType: VoyagerTransactionType | string;
  chainId: string; // in hex
  senderAddress: string; // in hex
  contractAddress: string; // in hex
  contractFuncName: string;
  contractCallData: RawCalldata;
  status?: TransactionStatus | string;
  executionStatus?: TransactionStatus | string;
  finalityStatus?: TransactionStatus | string;
  failureReason: string;
  eventIds: string[];
  timestamp: number;
};

export enum TransactionDataVersion {
  V2 = 'V2',
}

export enum ContractFuncName {
  Upgrade = 'upgrade',
  Transfer = 'transfer',
}

export type V2Transaction = Infer<typeof TransactionStruct>;

// Transaction type supports both legacy and V2 formats for backward compatibility
export type Transaction =
  | LegacyTransaction
  | (V2Transaction & { status?: TransactionStatus | string });

/* eslint-disable */
