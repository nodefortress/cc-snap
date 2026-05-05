import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signAndSubmitTransaction,
  verifyPreparedTransaction,
} from '../../utils/starknetUtils';
import { dialogService } from '../dialog-service';
import {
  Cip103InternalError,
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { submitTransactionHandler } from './submitTransaction';

jest.mock('../../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
}));

jest.mock('../../utils/starknetUtils', () => ({
  getKeysFromAddress: jest.fn(),
  signAndSubmitTransaction: jest.fn(),
  verifyPreparedTransaction: jest.fn(),
}));

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmSubmitTransaction: jest.fn(),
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
const mockedSignAndSubmitTransaction =
  signAndSubmitTransaction as jest.MockedFunction<
    typeof signAndSubmitTransaction
  >;
const mockedVerifyPreparedTransaction =
  verifyPreparedTransaction as jest.MockedFunction<
    typeof verifyPreparedTransaction
  >;
const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('submitTransactionHandler', () => {
  const transactionPayload = {
    preparedTx: {
      preparedTransaction: 'cHJlcGFyZWQtdHgtYnl0ZXM=',
      preparedTransactionHash: '0xpreparedhash',
    },
  };

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('submits a prepared transaction for a session-authorized account', async () => {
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
    mockedDialogService.confirmSubmitTransaction.mockResolvedValue();
    mockedVerifyPreparedTransaction.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
      publicKey: '0xpub',
      addressIndex: 0,
      derivationPath: ['m', "44'", "6767'", "0'", "0'", "0'"],
    } as any);
    mockedSignAndSubmitTransaction.mockResolvedValue({
      updateId: 'update-123',
    } as any);

    const result = await submitTransactionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_submitTransaction',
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
    expect(mockedDialogService.confirmSubmitTransaction).toHaveBeenCalledWith({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      transaction: transactionPayload,
    });
    expect(mockedVerifyPreparedTransaction).toHaveBeenCalledWith(
      transactionPayload.preparedTx,
    );
    expect(mockedGetKeysFromAddress).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({ chainId: '0x1' }),
      expect.objectContaining({ accContracts: expect.any(Array) }),
      '0xabc',
    );
    expect(mockedSignAndSubmitTransaction).toHaveBeenCalledWith(
      '0xabc',
      'private-key',
      transactionPayload.preparedTx,
    );
    expect(result).toStrictEqual({
      transactionHash: 'update-123',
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
    mockedDialogService.confirmSubmitTransaction.mockResolvedValue();
    mockedVerifyPreparedTransaction.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
    } as any);
    mockedSignAndSubmitTransaction.mockResolvedValue({
      updateId: 'update-123',
    } as any);

    await submitTransactionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_submitTransaction',
        params: {
          accountAddress: '0xabc',
          transaction: transactionPayload,
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmSubmitTransaction).toHaveBeenCalledWith(
      expect.objectContaining({ networkChainId: '0x1' }),
    );
  });

  it('rejects non-object params', async () => {
    await expect(
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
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
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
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
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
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

  it('rejects malformed prepared transaction payloads', async () => {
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
    mockedDialogService.confirmSubmitTransaction.mockResolvedValue();

    await expect(
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: {},
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects when the network cannot be resolved', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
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
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: transactionPayload,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('rejects when submission does not return an update id', async () => {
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
      currentNetwork: {
        chainId: '0x1',
        name: 'Mainnet',
        baseUrl: 'https://example.com',
        nodeUrl: 'https://node.example.com',
        accountClassHash: '0x123',
      },
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);
    mockedDialogService.confirmSubmitTransaction.mockResolvedValue();
    mockedVerifyPreparedTransaction.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
    } as any);
    mockedSignAndSubmitTransaction.mockResolvedValue({} as any);

    await expect(
      submitTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_submitTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: transactionPayload,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InternalError);
  });
});
