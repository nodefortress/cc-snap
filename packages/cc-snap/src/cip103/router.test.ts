import { dialogSpy, manageStateSpy } from '../../test/snap-provider.mock';
import { getEd25519Deriver } from '../utils/snap';
import {
  getKeysFromAddress,
  signAndSubmitTransaction,
  signMessage,
  signTransactions,
  verifyPreparedTransaction,
} from '../utils/starknetUtils';
import { Cip103ErrorCode, Cip103MethodNotFoundError } from './errors';
import * as observability from './observability';
import { routeCip103Request, isCip103Method } from './router';

jest.mock('../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
}));

jest.mock('../utils/starknetUtils', () => ({
  getKeysFromAddress: jest.fn(),
  signAndSubmitTransaction: jest.fn(),
  signMessage: jest.fn(),
  signTransactions: jest.fn(),
  verifyPreparedTransaction: jest.fn(),
}));

const mockedGetEd25519Deriver = getEd25519Deriver as jest.MockedFunction<
  typeof getEd25519Deriver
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
    jest.spyOn(observability, 'observeCip103Success');
    jest.spyOn(observability, 'observeCip103Failure');
    jest.clearAllMocks();
    dialogSpy.mockResolvedValue(true);
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
    } as any);
    mockedSignAndSubmitTransaction.mockResolvedValue({
      updateId: 'update-123',
    } as any);
    mockedSignMessage.mockResolvedValue(['111', '222'] as any);
    mockedSignTransactions.mockResolvedValue(['123', '456'] as any);
    mockedVerifyPreparedTransaction.mockResolvedValue();
    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [],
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
          cip103: { sessions: {} },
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

  it('routes cip103_connect', async () => {
    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
      },
    });

    expect(result).toMatchObject({
      session: {
        origin: 'https://example.com',
        networkChainId: '0x1',
        accountAddresses: expect.any(Array),
        scopes: expect.arrayContaining(['accounts:read', 'network:read']),
        status: 'connected',
      },
    });
  });

  it('routes cip103_getSession', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['session:read'],
      },
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getSession',
      params: {},
    });

    expect(result).toMatchObject({
      session: {
        origin: 'https://example.com',
        networkChainId: '0x1',
        accountAddresses: expect.any(Array),
        scopes: expect.arrayContaining([
          'accounts:read',
          'network:read',
          'session:read',
        ]),
        status: 'connected',
      },
    });
  });

  it('routes cip103_disconnect', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['session:disconnect'],
      },
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_disconnect',
      params: {},
    });

    expect(result).toStrictEqual({
      disconnected: true,
    });
  });

  it('routes cip103_getNetwork', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
      },
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getNetwork',
      params: {},
    });

    expect(result).toStrictEqual({
      network: {
        chainId: '0x1',
        name: 'Mainnet',
      },
    });
  });

  it('routes cip103_requestAccounts', async () => {
    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: { sessions: {} },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_requestAccounts',
      params: {
        networkChainId: '0x1',
        scopes: ['accounts:request'],
      },
    });

    expect(result).toMatchObject({
      accounts: [
        {
          address: '0xabc',
          publicKey: '0xpub',
          label: 'Primary',
          network: {
            chainId: '0x1',
            name: 'Mainnet',
          },
        },
      ],
      session: {
        origin: 'https://example.com',
        networkChainId: '0x1',
        scopes: expect.arrayContaining([
          'accounts:read',
          'network:read',
          'accounts:request',
        ]),
        status: 'connected',
      },
    });
  });

  it('routes cip103_getAccounts', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
      },
    });

    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: {
            sessions: {
              'https://example.com': {
                id: 'session-1',
                origin: 'https://example.com',
                version: 1,
                createdAt: '2025-01-01T00:00:00.000Z',
                updatedAt: '2025-01-01T00:00:00.000Z',
                networkChainId: '0x1',
                accountAddresses: ['0xabc'],
                scopes: ['accounts:read', 'network:read'],
                status: 'connected',
              },
            },
          },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_getAccounts',
      params: {},
    });

    expect(result).toStrictEqual({
      accounts: [
        {
          address: '0xabc',
          publicKey: '0xpub',
          label: 'Primary',
          network: {
            chainId: '0x1',
            name: 'Mainnet',
          },
        },
      ],
    });
  });

  it('routes cip103_signMessage', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['message:sign'],
      },
    });

    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: {
            sessions: {
              'https://example.com': {
                id: 'session-1',
                origin: 'https://example.com',
                version: 1,
                createdAt: '2025-01-01T00:00:00.000Z',
                updatedAt: '2025-01-01T00:00:00.000Z',
                networkChainId: '0x1',
                accountAddresses: ['0xabc'],
                scopes: ['accounts:read', 'network:read', 'message:sign'],
                status: 'connected',
              },
            },
          },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_signMessage',
      params: {
        accountAddress: '0xabc',
        networkChainId: '0x1',
        message: {
          domain: { name: 'Example' },
          types: {
            StarkNetDomain: [{ name: 'name', type: 'felt' }],
            Message: [{ name: 'contents', type: 'felt' }],
          },
          primaryType: 'Message',
          message: { contents: '1' },
        },
      },
    });

    expect(result).toStrictEqual({
      signature: expect.any(String),
    });
  });

  it('routes cip103_signTransaction', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['transaction:sign'],
      },
    });

    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: {
            sessions: {
              'https://example.com': {
                id: 'session-1',
                origin: 'https://example.com',
                version: 1,
                createdAt: '2025-01-01T00:00:00.000Z',
                updatedAt: '2025-01-01T00:00:00.000Z',
                networkChainId: '0x1',
                accountAddresses: ['0xabc'],
                scopes: ['accounts:read', 'network:read', 'transaction:sign'],
                status: 'connected',
              },
            },
          },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_signTransaction',
      params: {
        accountAddress: '0xabc',
        networkChainId: '0x1',
        transaction: {
          transactions: [
            {
              contractAddress: '0xdef',
              entrypoint: 'transfer',
              calldata: ['0x1'],
            },
          ],
          transactionsDetail: {
            walletAddress: '0xabc',
            chainId: '0x1',
            nonce: '0x1',
            maxFee: '0x2',
            version: '0x1',
          },
        },
      },
    });

    expect(result).toStrictEqual({
      signature: expect.any(String),
    });
  });

  it('routes cip103_proposeTransaction', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['transaction:propose'],
      },
    });

    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: {
            sessions: {
              'https://example.com': {
                id: 'session-1',
                origin: 'https://example.com',
                version: 1,
                createdAt: '2025-01-01T00:00:00.000Z',
                updatedAt: '2025-01-01T00:00:00.000Z',
                networkChainId: '0x1',
                accountAddresses: ['0xabc'],
                scopes: [
                  'accounts:read',
                  'network:read',
                  'transaction:propose',
                ],
                status: 'connected',
              },
            },
          },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_proposeTransaction',
      params: {
        accountAddress: '0xabc',
        networkChainId: '0x1',
        transaction: {
          kind: 'transfer',
          to: '0xdef',
          amount: '1',
        },
      },
    });

    expect(result).toMatchObject({
      proposalId: expect.any(String),
      status: 'accepted',
    });
  });

  it('routes cip103_submitTransaction', async () => {
    await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_connect',
      params: {
        networkChainId: '0x1',
        scopes: ['transaction:sign'],
      },
    });

    manageStateSpy.mockImplementation(async (params) => {
      if (params?.operation === 'get') {
        return {
          accContracts: [
            {
              address: '0xabc',
              publicKey: '0xpub',
              addressSalt: '0xsalt',
              addressIndex: 0,
              chainId: '0x1',
              accountName: 'Primary',
            },
          ],
          erc20Tokens: [],
          networks: [
            {
              chainId: '0x1',
              name: 'Mainnet',
              baseUrl: 'https://example.com',
              nodeUrl: 'https://node.example.com',
              accountClassHash: '0x123',
            },
          ],
          transactions: [],
          currentNetwork: {
            chainId: '0x1',
            name: 'Mainnet',
            baseUrl: 'https://example.com',
            nodeUrl: 'https://node.example.com',
            accountClassHash: '0x123',
          },
          cip103: {
            sessions: {
              'https://example.com': {
                id: 'session-1',
                origin: 'https://example.com',
                version: 1,
                createdAt: '2025-01-01T00:00:00.000Z',
                updatedAt: '2025-01-01T00:00:00.000Z',
                networkChainId: '0x1',
                accountAddresses: ['0xabc'],
                scopes: ['accounts:read', 'network:read', 'transaction:sign'],
                status: 'connected',
              },
            },
          },
        };
      }

      return null;
    });

    const result = await routeCip103Request('https://example.com', {
      jsonrpc: '2.0',
      id: 1,
      method: 'cip103_submitTransaction',
      params: {
        accountAddress: '0xabc',
        networkChainId: '0x1',
        transaction: {
          preparedTx: {
            preparedTransaction: 'cHJlcGFyZWQtdHgtYnl0ZXM=',
            preparedTransactionHash: '0xpreparedhash',
          },
        },
      },
    });

    expect(result).toStrictEqual({
      transactionHash: 'update-123',
    });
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
