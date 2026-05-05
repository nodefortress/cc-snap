import type { Json, JsonRpcRequest } from '@metamask/snaps-sdk';

import type {
  CIP103_DEFAULT_SCOPES,
  CIP103_PROTOCOL,
  CIP103_SESSION_STATUSES,
  CIP103_SUPPORTED_METHODS,
  CIP103_SUPPORTED_SCOPES,
} from './constants';

export type Cip103Scope = (typeof CIP103_SUPPORTED_SCOPES)[number];

export type Cip103DefaultScope = (typeof CIP103_DEFAULT_SCOPES)[number];

export type Cip103Method = (typeof CIP103_SUPPORTED_METHODS)[number];

export type Cip103Protocol = typeof CIP103_PROTOCOL;

export type Cip103SessionStatus = (typeof CIP103_SESSION_STATUSES)[number];

export type Cip103JsonObject = { [key: string]: Json };

export type Cip103HandlerResult = Json | Cip103JsonObject | string | null;

export type Cip103Request<TParams = Json | Cip103JsonObject | undefined> =
  JsonRpcRequest & {
    method: Cip103Method;
    params?: TParams;
  };

export type Cip103NetworkRef = {
  chainId: string;
  name?: string;
};

export type Cip103Account = {
  address: string;
  publicKey?: string;
  label?: string;
  network?: Cip103NetworkRef;
};

export type Cip103WalletAccount = {
  primary: boolean;
  partyId: string;
  status: 'initialized' | 'allocated' | 'removed';
  hint: string;
  publicKey: string;
  namespace: string;
  networkId: string;
  signingProviderId: string;
};

export type Cip103Session = {
  id: string;
  origin: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  networkChainId?: string;
  accountAddresses: string[];
  scopes: Cip103Scope[];
  status: Cip103SessionStatus;
};

export type Cip103AuditLogEntry = {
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
  metadata?: Cip103JsonObject;
  previousEntryHash?: string;
  entryHash: string;
};

export type Cip103AuditLogRecordInput = Omit<
  Cip103AuditLogEntry,
  'previousEntryHash' | 'entryHash'
>;

export type Cip103AuditLogRecordResult = {
  entry: Cip103AuditLogEntry;
  prunedCount: number;
};

export type Cip103AuditLogQuery = {
  origin?: string;
  method?: string;
  status?: string;
  fromTimestamp?: string;
  toTimestamp?: string;
};

export type Cip103ConnectParams = {
  scopes?: Cip103Scope[];
  networkChainId?: string;
};

export type Cip103ConnectResult = {
  isConnected: boolean;
  reason?: string;
  isNetworkConnected: boolean;
  networkReason?: string;
  userUrl?: string;
};

export type Cip103GetSessionResult = {
  session: Cip103Session | null;
};

export type Cip103GetNetworkResult = {
  networkId: string;
  ledgerApi?: string;
  accessToken?: string;
};

export type Cip103StatusResult = {
  provider: {
    id: string;
    version: string;
    providerType: 'browser' | 'desktop' | 'mobile' | 'remote';
    url?: string;
    userUrl?: string;
  };
  connection: Cip103ConnectResult;
  network?: Cip103GetNetworkResult;
  session?: {
    userId: string;
  };
};

export type Cip103DisconnectResult = null;

export type Cip103ListAccountsResult = Cip103WalletAccount[];

export type Cip103RequestAccountsParams = {
  scopes?: Cip103Scope[];
  networkChainId?: string;
};

export type Cip103RequestAccountsResult = Cip103WalletAccount[];

export type Cip103SignMessageParams = {
  accountAddress?: string;
  message: Json;
  networkChainId?: string;
};

export type Cip103SignMessageResult = {
  signature: string;
};

export type Cip103SignTransactionParams = {
  accountAddress: string;
  transaction: Cip103JsonObject;
  networkChainId?: string;
};

export type Cip103SignTransactionResult = {
  signature: string;
};

export type Cip103SubmitTransactionParams = {
  accountAddress: string;
  transaction: Cip103JsonObject;
  networkChainId?: string;
};

export type Cip103SubmitTransactionResult = {
  transactionHash: string;
};

export type Cip103PrepareExecuteParams = Cip103JsonObject;

export type Cip103PrepareExecuteResult = {
  commandId: string;
  partyId: string;
  actAs: string[];
  readAs: string[];
  commands: Json | Cip103JsonObject;
  disclosedContracts: Json;
  preparedTx: Json | Cip103JsonObject;
  preparedTransaction?: string;
  preparedTransactionHash?: string;
  hashingSchemeVersion?: string;
  costEstimation?: Json;
};

export type Cip103PrepareExecuteAndWaitResult = {
  tx: {
    status: 'executed';
    commandId: string;
    // Per Splice OpenRPC `TxChangedEvent`, the `executed` payload must be
    // exactly `{ updateId, completionOffset }`. Top-level `updateId`/`offset`
    // siblings have been removed for strict schema compliance.
    payload: {
      updateId: string;
      completionOffset: number;
    };
  };
};

export type Cip103LedgerApiParams = {
  requestMethod: 'get' | 'post';
  resource: string;
  body?: Cip103JsonObject;
  query?: Cip103JsonObject;
  path?: Cip103JsonObject;
  headers?: Cip103JsonObject;
};

export type Cip103LedgerApiResult = Cip103JsonObject;

export type Cip103ProposeTransactionParams = {
  accountAddress: string;
  transaction: Cip103JsonObject;
  networkChainId?: string;
};

export type Cip103ProposeTransactionResult = {
  proposalId: string;
  status: 'accepted' | 'rejected' | 'pending';
};

export type Cip103DiscoverResult = {
  protocol: Cip103Protocol;
  version: string;
  methods: Cip103Method[];
  scopes: Cip103Scope[];
};

export type Cip103GetVersionResult = {
  version: string;
};

export type Cip103HandlerContext = {
  origin: string;
};

export type Cip103Handler<TParams = Json | Cip103JsonObject | undefined> = (
  request: Cip103Request<TParams>,
  context: Cip103HandlerContext,
) => Promise<Cip103HandlerResult>;
