import type { SnapState } from '../../types/snapState';
import { dialogService } from '../dialog-service';
import { eventBus } from '../event-bus';
import {
  Cip103InvalidParamsError,
  Cip103InvalidRequestError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { connectHandler } from './connect';

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmConnect: jest.fn(),
    confirmScopeExpansion: jest.fn(),
  },
}));

jest.mock('../event-bus', () => ({
  eventBus: {
    publish: jest.fn(),
  },
}));

jest.mock('../session-manager', () => ({
  sessionManager: {
    getSession: jest.fn(),
    upsertSession: jest.fn(),
  },
}));

jest.mock('../state', () => ({
  getCip103State: jest.fn(),
}));

const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedEventBus = eventBus as jest.Mocked<typeof eventBus>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('connectHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('creates a new connected session after user approval', async () => {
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
    } as SnapState);
    mockedSessionManager.getSession.mockResolvedValue(null);
    mockedDialogService.confirmConnect.mockResolvedValue();
    mockedSessionManager.upsertSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      status: 'connected',
    });

    const result = await connectHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_connect',
        params: {
          scopes: ['message:sign'],
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmConnect).toHaveBeenCalledWith({
      origin: 'https://example.com',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'message:sign'],
    });
    expect(mockedSessionManager.upsertSession).toHaveBeenCalledWith({
      origin: 'https://example.com',
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      status: 'connected',
    });
    expect(mockedEventBus.publish).toHaveBeenCalledWith(
      'cip103.sessionCreated',
      'https://example.com',
      {
        accountAddresses: ['0xabc'],
        networkChainId: '0x1',
        scopes: ['accounts:read', 'network:read', 'message:sign'],
        status: 'connected',
      },
      'session-1',
    );
    expect(result).toStrictEqual({
      session: {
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
    });
  });

  it('expands scopes for an existing session after user approval', async () => {
    mockedGetCip103State.mockResolvedValue({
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
    } as SnapState);
    mockedSessionManager.getSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read'],
      status: 'connected',
    });
    mockedDialogService.confirmScopeExpansion.mockResolvedValue();
    mockedSessionManager.upsertSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      status: 'connected',
    });

    await connectHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_connect',
        params: {
          scopes: ['transaction:sign'],
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmScopeExpansion).toHaveBeenCalledWith({
      origin: 'https://example.com',
      currentScopes: ['accounts:read', 'network:read'],
      requestedScopes: ['accounts:read', 'network:read', 'transaction:sign'],
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
    });
    expect(mockedDialogService.confirmConnect).not.toHaveBeenCalled();
    expect(mockedEventBus.publish).toHaveBeenCalledWith(
      'cip103.sessionUpdated',
      'https://example.com',
      expect.objectContaining({
        scopes: ['accounts:read', 'network:read', 'transaction:sign'],
      }),
      'session-1',
    );
  });

  it('reuses existing scopes without requiring scope expansion', async () => {
    mockedGetCip103State.mockResolvedValue({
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
    } as SnapState);
    mockedSessionManager.getSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      status: 'connected',
    });
    mockedDialogService.confirmConnect.mockResolvedValue();
    mockedSessionManager.upsertSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      status: 'connected',
    });

    await connectHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_connect',
        params: {
          scopes: ['message:sign'],
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmScopeExpansion).not.toHaveBeenCalled();
    expect(mockedDialogService.confirmConnect).toHaveBeenCalledTimes(1);
  });

  it('rejects invalid params', async () => {
    await expect(
      connectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_connect',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects unsupported scopes', async () => {
    await expect(
      connectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_connect',
          params: {
            scopes: ['unknown:scope' as any],
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects missing origin', async () => {
    await expect(
      connectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_connect',
        },
        { origin: '   ' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('rejects when no network can be resolved', async () => {
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    } as SnapState);
    mockedSessionManager.getSession.mockResolvedValue(null);

    await expect(
      connectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_connect',
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });
});
