import { expect } from 'chai';

import { dialogSpy, manageStateSpy } from '../../test/snap-provider.mock';
import { getEd25519Deriver, getStateData, setStateData } from '../utils/snap';
import {
  getKeysFromAddress,
  signMessage,
  signTransactions,
  verifyPreparedTransaction,
} from '../utils/starknetUtils';
import { WalletApi } from '../wallet/account/walletApi';
import { Cip103ErrorCode } from './errors';
import { routeCip103Request } from './router';
import type { Cip103Request } from './types';

jest.mock('../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
  getProvider: () => snap,
  getStateData: jest.fn(async () =>
    snap.request({
      method: 'snap_manageState',
      params: { operation: 'get' },
    }),
  ),
  setStateData: jest.fn(async (newState) =>
    snap.request({
      method: 'snap_manageState',
      params: { operation: 'update', newState },
    }),
  ),
}));

jest.mock('../utils/starknetUtils', () => ({
  getKeysFromAddress: jest.fn(),
  signAndSubmitTransaction: jest.fn(),
  signMessage: jest.fn(),
  signTransactions: jest.fn(),
  verifyPreparedTransaction: jest.fn(),
}));

jest.mock('../wallet/account/walletApi', () => ({
  WalletApi: {
    prepareExecute: jest.fn(),
    executeSubmission: jest.fn(),
    ledgerApi: jest.fn(),
  },
}));

type OpenRpcMethod =
  | 'status'
  | 'connect'
  | 'disconnect'
  | 'isConnected'
  | 'getActiveNetwork'
  | 'prepareExecute'
  | 'prepareExecuteAndWait'
  | 'signMessage'
  | 'ledgerApi'
  | 'accountsChanged'
  | 'getPrimaryAccount'
  | 'listAccounts'
  | 'txChanged';

type SnapStateFixture = Awaited<ReturnType<typeof createStateFixture>>;

const origin = 'https://dapp.example.com';

const OPENRPC_DAPP_API_METHODS: OpenRpcMethod[] = [
  'status',
  'connect',
  'disconnect',
  'isConnected',
  'getActiveNetwork',
  'prepareExecute',
  'prepareExecuteAndWait',
  'signMessage',
  'ledgerApi',
  'accountsChanged',
  'getPrimaryAccount',
  'listAccounts',
  'txChanged',
];

const REQUIRED_SYNC_OPENRPC_METHODS: OpenRpcMethod[] = [
  'connect',
  'disconnect',
  'isConnected',
  'status',
  'getActiveNetwork',
  'listAccounts',
  'getPrimaryAccount',
  'signMessage',
  'prepareExecute',
  'ledgerApi',
];

/**
 *
 */
function createStateFixture() {
  return {
    accContracts: [
      {
        addressSalt: 'salt-0',
        publicKey: 'public-key-0',
        address: 'party-0',
        partyId: 'party-0::fingerprint-0',
        addressIndex: 0,
        chainId: 'canton:localnet',
        accountName: 'Alice',
        isDeployed: true,
      },
      {
        addressSalt: 'salt-1',
        publicKey: 'public-key-1',
        address: 'party-1',
        partyId: 'party-1::fingerprint-1',
        addressIndex: 1,
        chainId: 'canton:localnet',
        accountName: 'Bob',
        isDeployed: true,
      },
    ],
    erc20Tokens: [],
    networks: [
      {
        chainId: 'canton:localnet',
        name: 'Local Canton',
        baseUrl: 'https://wallet-api.example.com',
        nodeUrl: 'https://ledger-api.example.com',
        accountClassHash: '0x123',
      },
    ],
    transactions: [],
    currentNetwork: {
      chainId: 'canton:localnet',
      name: 'Local Canton',
      baseUrl: 'https://wallet-api.example.com',
      nodeUrl: 'https://ledger-api.example.com',
      accountClassHash: '0x123',
    },
    cip103: {
      sessions: {},
      audit: {
        entries: [],
      },
    },
  };
}

/**
 *
 */
function setupPersistentSnapState(): SnapStateFixture {
  const state = createStateFixture();

  manageStateSpy.mockImplementation(async (params) => {
    if (params?.operation === 'get') {
      return state;
    }

    if (params?.operation === 'update') {
      Object.assign(state, params.newState);
      return null;
    }

    return null;
  });

  return state;
}

/**
 *
 * @param method
 * @param params
 */
async function invokeSnapLike<TResult>(
  method: string,
  params?: unknown,
): Promise<TResult> {
  return (await routeCip103Request(origin, {
    jsonrpc: '2.0',
    id: 1,
    method,
    params,
  } as Cip103Request)) as TResult;
}

/**
 *
 * @param value
 */
function expectConnectResult(value: any): void {
  expect(value).to.be.an('object');
  expect(value).to.have.property('isConnected').that.is.a('boolean');
  expect(value).to.have.property('isNetworkConnected').that.is.a('boolean');
}

/**
 *
 * @param value
 */
function expectNetwork(value: any): void {
  expect(value).to.be.an('object');
  expect(value).to.have.property('networkId').that.is.a('string');
  expect(value).to.not.have.property('chainId');
}

/**
 *
 * @param value
 * @param primary
 */
function expectWallet(value: any, primary: boolean): void {
  expect(value).to.deep.include({
    primary,
    status: 'allocated',
  });
  expect(value).to.have.property('partyId').that.is.a('string');
  expect(value).to.have.property('hint').that.is.a('string');
  expect(value).to.have.property('publicKey').that.is.a('string');
  expect(value).to.have.property('namespace').that.is.a('string');
  expect(value).to.have.property('networkId').that.is.a('string');
  expect(value).to.have.property('signingProviderId').that.is.a('string');
  expect(value).to.not.have.property('address');
  expect(value).to.not.have.property('network');
}

describe('CIP-0103 OpenRPC compatibility', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    dialogSpy.mockResolvedValue(true);
    const state = setupPersistentSnapState();

    (
      getStateData as jest.MockedFunction<typeof getStateData>
    ).mockImplementation(async () => state);
    (
      setStateData as jest.MockedFunction<typeof setStateData>
    ).mockImplementation(async (newState) => {
      Object.assign(state, newState);
    });
    (
      getEd25519Deriver as jest.MockedFunction<typeof getEd25519Deriver>
    ).mockResolvedValue(jest.fn() as any);
    (
      getKeysFromAddress as jest.MockedFunction<typeof getKeysFromAddress>
    ).mockResolvedValue({
      privateKey: Buffer.alloc(64).toString('base64'),
      publicKey: Buffer.alloc(32).toString('base64'),
    } as any);
    (WalletApi.prepareExecute as jest.Mock).mockResolvedValue({
      commandId: 'cmd-1',
      partyId: 'party-0::fingerprint-0',
      actAs: ['party-0::fingerprint-0'],
      readAs: [],
      commands: {
        exercise: {
          templateId: 'pkg:Module:Template',
          contractId: 'cid',
          choice: 'Archive',
          argument: {},
        },
      },
      disclosedContracts: [],
      preparedTx: {
        preparedTransaction: 'prepared-tx',
        preparedTransactionHash: 'cHJlcGFyZWQtaGFzaA==',
      },
      preparedTransaction: 'prepared-tx',
      preparedTransactionHash: 'cHJlcGFyZWQtaGFzaA==',
      hashingSchemeVersion: 'v1',
    });
    (WalletApi.executeSubmission as jest.Mock).mockResolvedValue({
      updateId: 'update-123',
      offset: '42',
      status: { code: 0 },
    });
    (WalletApi.ledgerApi as jest.Mock).mockResolvedValue({ version: '2.0.0' });
    (signMessage as jest.MockedFunction<typeof signMessage>).mockResolvedValue([
      '111',
      '222',
    ] as any);
    (
      signTransactions as jest.MockedFunction<typeof signTransactions>
    ).mockResolvedValue(['333', '444'] as any);
    (
      verifyPreparedTransaction as jest.MockedFunction<
        typeof verifyPreparedTransaction
      >
    ).mockResolvedValue();
  });

  it('documents the official OpenRPC dApp API method names this snap must bridge', () => {
    expect(OPENRPC_DAPP_API_METHODS).to.deep.equal([
      'status',
      'connect',
      'disconnect',
      'isConnected',
      'getActiveNetwork',
      'prepareExecute',
      'prepareExecuteAndWait',
      'signMessage',
      'ledgerApi',
      'accountsChanged',
      'getPrimaryAccount',
      'listAccounts',
      'txChanged',
    ]);
  });

  it('advertises bridge methods for the required synchronous OpenRPC dApp API', async () => {
    const discover = await invokeSnapLike<{ methods: string[] }>(
      'cip103_discover',
      {},
    );

    for (const method of REQUIRED_SYNC_OPENRPC_METHODS) {
      expect(discover.methods).to.include(`cip103_${method}`);
    }
  });

  it('returns OpenRPC ConnectResult shapes for connect and isConnected', async () => {
    const connect = await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });
    expectConnectResult(connect);
    expect(connect).to.include({
      isConnected: true,
      isNetworkConnected: true,
    });

    const isConnected = await invokeSnapLike('cip103_isConnected', {});
    expectConnectResult(isConnected);
    expect(isConnected).to.deep.equal(connect);
  });

  it('returns an OpenRPC StatusEvent shape', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const status = await invokeSnapLike<any>('cip103_status', {});

    expect(status).to.have.property('provider').that.deep.includes({
      id: '@nodefortress/cc-snap',
      providerType: 'browser',
    });
    expect(status.provider).to.have.property('version').that.is.a('string');
    expectConnectResult(status.connection);
    expectNetwork(status.network);
    expect(status.session).to.deep.equal({ userId: origin });
  });

  it('returns OpenRPC Network and Wallet account shapes', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const network = await invokeSnapLike('cip103_getActiveNetwork', {});
    expectNetwork(network);
    expect(network).to.deep.include({
      networkId: 'canton:localnet',
      ledgerApi: 'https://ledger-api.example.com',
    });

    const accounts = await invokeSnapLike<any[]>('cip103_listAccounts', {});
    expect(accounts).to.be.an('array').with.length(2);
    expectWallet(accounts[0], true);
    expectWallet(accounts[1], false);

    const primaryAccount = await invokeSnapLike('cip103_getPrimaryAccount', {});
    expect(primaryAccount).to.deep.equal(accounts[0]);
  });

  it('accepts OpenRPC signMessage params without requiring accountAddress', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const result = await invokeSnapLike('cip103_signMessage', {
      message: 'hello canton',
    });

    expect(result).to.deep.equal({ signature: '["111","222"]' });
  });

  it('prepares OpenRPC prepareExecute without executing submission', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const result = await invokeSnapLike<any>('cip103_prepareExecute', {
      commands: {
        exercise: {
          templateId: 'pkg:Module:Template',
          contractId: 'cid',
          choice: 'Archive',
          argument: {},
        },
      },
    });

    expect((WalletApi.prepareExecute as jest.Mock).mock.calls).to.have.length(1);
    expect((WalletApi.executeSubmission as jest.Mock).mock.calls).to.have.length(0);
    expect(result).to.have.property('commandId', 'cmd-1');
    expect(result).to.have.property('preparedTransactionHash', 'cHJlcGFyZWQtaGFzaA==');
    expect(result).to.not.have.property('submission');
  });

  it('routes OpenRPC prepareExecuteAndWait and returns executed tx payload', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const result = await invokeSnapLike<any>('cip103_prepareExecuteAndWait', {
      commands: {
        exercise: {
          templateId: 'pkg:Module:Template',
          contractId: 'cid',
          choice: 'Archive',
          argument: {},
        },
      },
    });

    // CIP-0103 / Splice OpenRPC TxChangedEvent (status='executed') requires
    // payload to be exactly { updateId, completionOffset }. updateId/offset
    // siblings were previously top-level on `tx` — they have been moved
    // under `tx.payload` for spec compliance.
    expect(result.tx).to.deep.include({
      status: 'executed',
      commandId: 'cmd-1',
    });
    expect(result.tx.payload).to.deep.equal({
      updateId: 'update-123',
      completionOffset: 42,
    });
    expect(result.tx).to.not.have.property('updateId');
    expect(result.tx).to.not.have.property('offset');
  });

  it('proxies supported OpenRPC ledgerApi requests through wallet-api', async () => {
    await invokeSnapLike('cip103_connect', {
      scopes: ['message:sign', 'transaction:sign', 'ledger:read'],
    });

    const result = await invokeSnapLike<any>('cip103_ledgerApi', {
      requestMethod: 'get',
      resource: '/v2/version',
    });

    expect((WalletApi.ledgerApi as jest.Mock).mock.calls).to.have.length(1);
    expect(result).to.deep.equal({ version: '2.0.0' });
  });

  it('normalizes unknown failures to safe JSON-RPC internal errors', async () => {
    (
      getStateData as jest.MockedFunction<typeof getStateData>
    ).mockRejectedValue(new Error('secret internal stack detail'));

    try {
      await invokeSnapLike('cip103_status', {});
      throw new Error('Expected cip103_status to reject');
    } catch (error: any) {
      expect(error).to.have.property('code', Cip103ErrorCode.Internal);
      expect(error).to.have.property('message', 'Internal CIP-0103 error');
    }
  });
});
