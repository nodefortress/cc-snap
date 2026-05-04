import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signTransactions,
} from '../../utils/starknetUtils';
import { dialogService } from '../dialog-service';
import {
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { signTransactionHandler } from './signTransaction';

jest.mock('../../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
}));

jest.mock('../../utils/starknetUtils', () => ({
  getKeysFromAddress: jest.fn(),
  signTransactions: jest.fn(),
}));

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmSignTransaction: jest.fn(),
  },
}));

jest.mock('../session-manager', () => ({
  sessionManager: {
    requireScope: jest.fn(),
  },
}));

jest.mock('../state', () => ({
  getCip103State: jest.fn(),
}));

const mockedGetEd25519Deriver = getEd25519Deriver as jest.MockedFunction<
  typeof getEd25519Deriver
>;
const mockedGetKeysFromAddress = getKeysFromAddress as jest.MockedFunction<
  typeof getKeysFromAddress
>;
const mockedSignTransactions = signTransactions as jest.MockedFunction<
  typeof signTransactions
>;
const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('signTransactionHandler', () => {
  const transactionPayload = {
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
  };

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('signs a transaction for a session-authorized account', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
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
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);
    mockedDialogService.confirmSignTransaction.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
      publicKey: '0xpub',
      addressIndex: 0,
      derivationPath: ['m', "44'", "6767'", "0'", "0'", "0'"],
    } as any);
    mockedSignTransactions.mockResolvedValue(['123', '456'] as any);

    const result = await signTransactionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_signTransaction',
        params: {
          accountAddress: '0xabc',
          networkChainId: '0x1',
          transaction: transactionPayload,
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'transaction:sign',
    );
    expect(mockedDialogService.confirmSignTransaction).toHaveBeenCalledWith({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      transaction: transactionPayload,
    });
    expect(mockedGetKeysFromAddress).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ chainId: '0x1' }),
      expect.objectContaining({ accContracts: expect.any(Array) }),
      '0xabc',
    );
    expect(mockedSignTransactions).toHaveBeenCalledWith(
      'private-key',
      transactionPayload.transactions,
      transactionPayload.transactionsDetail,
    );
    expect(result).toStrictEqual({
      signature: JSON.stringify(['123', '456']),
    });
  });

  it('falls back to the session network when params omit networkChainId', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [
        {
          address: '0xabc',
          publicKey: '0xpub',
          addressSalt: '0xsalt',
          addressIndex: 0,
          chainId: '0x1',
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
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);
    mockedDialogService.confirmSignTransaction.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
    } as any);
    mockedSignTransactions.mockResolvedValue(['123', '456'] as any);

    await signTransactionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_signTransaction',
        params: {
          accountAddress: '0xabc',
          transaction: transactionPayload,
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmSignTransaction).toHaveBeenCalledWith(
      expect.objectContaining({ networkChainId: '0x1' }),
    );
  });

  it('rejects non-object params', async () => {
    await expect(
      signTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signTransaction',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects unauthorized account addresses', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xaaa'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);

    await expect(
      signTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: transactionPayload,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('rejects when the requested network differs from the session network', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);

    await expect(
      signTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signTransaction',
          params: {
            accountAddress: '0xabc',
            networkChainId: '0x2',
            transaction: transactionPayload,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('rejects when the account cannot be resolved on the authorized network', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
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
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);

    await expect(
      signTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: transactionPayload,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('rejects malformed transaction signing payloads', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [
        {
          address: '0xabc',
          publicKey: '0xpub',
          addressSalt: '0xsalt',
          addressIndex: 0,
          chainId: '0x1',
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
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);
    mockedDialogService.confirmSignTransaction.mockResolvedValue();

    await expect(
      signTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: {
              transactions: 'invalid',
              transactionsDetail: {},
            } as any,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });
});
