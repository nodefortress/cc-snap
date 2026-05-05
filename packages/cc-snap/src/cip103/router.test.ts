import { dialogSpy, manageStateSpy } from '../../test/snap-provider.mock';
import { getEd25519Deriver, getStateData, setStateData } from '../utils/snap';
import {
  getKeysFromAddress,
  signAndSubmitTransaction,
  signMessage,
  signTransactions,
  verifyPreparedTransaction,
} from '../utils/starknetUtils';
import { WalletApi } from '../wallet/account/walletApi';
import { Cip103ErrorCode, Cip103MethodNotFoundError } from './errors';
import * as observability from './observability';
import { routeCip103Request, isCip103Method } from './router';

jest.mock('../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
  getProvider: () => snap,
  getStateData: jest.fn(),
  setStateData: jest.fn(),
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

const mockedGetEd25519Deriver = getEd25519Deriver as jest.MockedFunction<
  typeof getEd25519Deriver
>;
const mockedGetStateData = getStateData as jest.MockedFunction<
  typeof getStateData
>;
const mockedSetStateData = setStateData as jest.MockedFunction<
  typeof setStateData
>;
const mockedGetKeysFromAddress = getKeysFromAddress as jest.MockedFunction<
  typeof getKeysFromAddress
>;
const mockedSignAndSubmitTransaction =
  signAndSubmitTransaction as jest.MockedFunction<
    typeof signAndSubmitTransaction
  >;
const mockedSignMessage = signMessage as jest.MockedFunction<
  typeof signMessage
>;
const mockedSignTransactions = signTransactions as jest.MockedFunction<
  typeof signTransactions
>;
const mockedVerifyPreparedTransaction =
  verifyPreparedTransaction as jest.MockedFunction<
    typeof verifyPreparedTransaction
  >;

describe('cip103 router scaffolding', () => {
  beforeEach(() => {
    jest.spyOn(observability, 'beginCip103Observation');
    jest.spyOn(observability, 'observeCip103Success').mockResolvedValue({
      requestId: 'test-request',
      durationMs: 0,
    });
    jest.spyOn(observability, 'observeCip103Failure').mockResolvedValue({
      requestId: 'test-request',
      durationMs: 0,
      errorMessage: 'test failure',
    });
    jest.clearAllMocks();
    dialogSpy.mockResolvedValue(true);
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: Buffer.alloc(64).toString('base64'),
      publicKey: Buffer.alloc(32).toString('base64'),
    } as any);
    (WalletApi.prepareExecute as jest.Mock).mockResolvedValue({
      commandId: 'cmd-1',
      partyId: 'party-0::fingerprint-0',
      actAs: ['party-0::fingerprint-0'],
      readAs: [],
      commands: { create: { templateId: 'T', arguments: {} } },
      disclosedContracts: [],
      preparedTx: {
        preparedTransaction: 'prepared-tx',
        preparedTransactionHash: 'cHJlcGFyZWQtaGFzaA==',
      },
      preparedTransaction: 'prepared-tx',
      preparedTransactionHash: 'cHJlcGFyZWQtaGFzaA==',
    });
    (WalletApi.executeSubmission as jest.Mock).mockResolvedValue({
      updateId: 'update-123',
      offset: '42',
      status: { code: 0 },
    });
    (WalletApi.ledgerApi as jest.Mock).mockResolvedValue({ version: '2.0.0' });
    mockedSignAndSubmitTransaction.mockResolvedValue({
      updateId: 'update-123',
    } as any);
    mockedSignMessage.mockResolvedValue(['111', '222'] as any);
    mockedSignTransactions.mockResolvedValue(['123', '456'] as any);
    mockedVerifyPreparedTransaction.mockResolvedValue();
    const state = {
      accContracts: [
        {
          addressSalt: 'salt-0',
          publicKey: 'public-key-0',
          address: 'party-0',
          partyId: 'party-0::fingerprint-0',
          addressIndex: 0,
          chainId: '0x1',
          accountName: 'Alice',
          isDeployed: true,
        },
      ],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      currentNetwork: {
        chainId: '0x1',
        name: 'Mainnet',
        baseUrl: 'https://example.com',
        nodeUrl: 'https://node.example.com',
        accountClassHash: '0x123',
      },
      cip103: { sessions: {}, audit: { entries: [] } },
    };
    mockedGetStateData.mockResolvedValue(state as any);
    mockedSetStateData.mockImplementation(async (newState) => {
      Object.assign(state, newState);
    });
    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              addressSalt: 'salt-0',
              publicKey: 'public-key-0',
              address: 'party-0',
              partyId: 'party-0::fingerprint-0',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Alice',
              isDeployed: true,
            },
          ],
          erc20Tokens: [],
          networks: [],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: { sessions: {}, audit: { entries: [] } },
        };
      }

      return null;
    });
  });

  it('detects cip103 methods by prefix', () => {
    expect(isCip103Method('cip103_discover')).toBe(true);
    expect(isCip103Method('canton_getCurrentNetwork')).toBe(false);
  });

  it('emits observability hooks for successful requests', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_discover',
    });

    expect(observability.beginCip103Observation).toHaveBeenCalledWith(
      'https://example.com',
      'cip103_discover',
    );
    expect(observability.observeCip103Success).toHaveBeenCalledTimes(1);
    expect(observability.observeCip103Failure).not.toHaveBeenCalled();
  });

  it('emits observability hooks for failed requests', async () => {
    await expect(
      routeCip103Request('https://example.com', {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_unknown' as any,
      }),
    ).rejects.toBeInstanceOf(Cip103MethodNotFoundError);

    expect(observability.beginCip103Observation).toHaveBeenCalledWith(
      'https://example.com',
      'cip103_unknown',
    );
    expect(observability.observeCip103Failure).toHaveBeenCalledTimes(1);
  });

  it('routes cip103_discover', async () => {
    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_discover',
    });

    expect(result).toMatchObject({
      protocol: 'cip-0103',
      version: expect.any(String),
      methods: expect.arrayContaining([
        'cip103_discover',
        'cip103_getVersion',
        'cip103_getSession',
        'cip103_getNetwork',
        'cip103_getAccounts',
        'cip103_requestAccounts',
        'cip103_signMessage',
        'cip103_proposeTransaction',
        'cip103_prepareExecuteAndWait',
      ]),
      scopes: expect.arrayContaining(['accounts:read', 'network:read']),
    });
  });

  it('routes cip103_getVersion', async () => {
    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getVersion',
    });

    expect(result).toStrictEqual({
      version: expect.any(String),
    });
  });

  it('routes stateful OpenRPC session, network, and account methods', async () => {
    const connect = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['session:read', 'session:disconnect'],
      },
    });

    expect(connect).toStrictEqual({
      isConnected: true,
      isNetworkConnected: true,
    });

    const session = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getSession',
      params: {},
    });

    expect(session).toMatchObject({
      session: {
        origin: 'https://example.com',
        networkChainId: '0x1',
        accountAddresses: ['party-0'],
        scopes: expect.arrayContaining(['accounts:read', 'network:read']),
        status: 'connected',
      },
    });

    const network = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getNetwork',
      params: {},
    });

    expect(network).toStrictEqual({
      networkId: '0x1',
      ledgerApi: 'https://node.example.com',
    });

    const accounts = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getAccounts',
      params: {},
    });

    expect(accounts).toStrictEqual([
      {
        primary: true,
        partyId: 'party-0::fingerprint-0',
        status: 'allocated',
        hint: 'Alice',
        publicKey: 'public-key-0',
        namespace: 'public-key-0',
        networkId: '0x1',
        signingProviderId: expect.any(String),
      },
    ]);

    const disconnected = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_disconnect',
      params: {},
    });

    expect(disconnected).toBeNull();
  });

  it('routes prepareExecute without executing submission after connect', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['transaction:sign', 'ledger:read'],
      },
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_prepareExecute',
      params: {
        commands: { create: { templateId: 'T', arguments: {} } },
      },
    });

    expect(result).toMatchObject({
      commandId: 'cmd-1',
      preparedTransactionHash: 'cHJlcGFyZWQtaGFzaA==',
    });
    expect(WalletApi.executeSubmission).not.toHaveBeenCalled();
  });

  it('routes prepareExecuteAndWait after connect', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['transaction:sign', 'ledger:read'],
      },
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_prepareExecuteAndWait',
      params: {
        commands: { create: { templateId: 'T', arguments: {} } },
      },
    });

    // tx.payload is the spec-mandated nested shape per Splice OpenRPC.
    expect(result).toMatchObject({
      tx: {
        status: 'executed',
        commandId: 'cmd-1',
        payload: {
          updateId: 'update-123',
        },
      },
    });
    expect(WalletApi.executeSubmission).toHaveBeenCalledTimes(1);
  });

  it('throws a typed CIP-0103 error for unsupported methods', async () => {
    const promise = routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_unsupported' as any,
    });

    await expect(promise).rejects.toBeInstanceOf(Cip103MethodNotFoundError);
    await expect(promise).rejects.toMatchObject({
      code: Cip103ErrorCode.MethodNotFound,
    });
  });
});
