import { Cip103InvalidParamsError, Cip103UnauthorizedError } from '../errors';
import { sessionManager } from '../session-manager';
import { getSessionHandler } from './getSession';

jest.mock('../session-manager', () => ({
  sessionManager: {
    requireScope: jest.fn(),
  },
}));

const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;

describe('getSessionHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('rejects requests without an active authorized session', async () => {
    mockedSessionManager.requireScope.mockRejectedValue(
      new Cip103UnauthorizedError('No active CIP-0103 session found'),
    );

    await expect(
      getSessionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getSession',
          params: {},
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'session:read',
    );
  });

  it('returns the active session for the requesting origin', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'session:read'],
      status: 'connected',
    });

    const result = await getSessionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getSession',
        params: {},
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual({
      session: {
        id: 'session-1',
        origin: 'https://example.com',
        version: 1,
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-02T00:00:00.000Z',
        networkChainId: '0x1',
        accountAddresses: ['0xabc'],
        scopes: ['accounts:read', 'network:read', 'session:read'],
        status: 'connected',
      },
    });
  });

  it('supports empty params when omitted', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      accountAddresses: [],
      scopes: ['accounts:read', 'network:read', 'session:read'],
      status: 'connected',
    });

    const result = await getSessionHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getSession',
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual({
      session: {
        id: 'session-1',
        origin: 'https://example.com',
        version: 1,
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-02T00:00:00.000Z',
        accountAddresses: [],
        scopes: ['accounts:read', 'network:read', 'session:read'],
        status: 'connected',
      },
    });
  });

  it('rejects non-object params', async () => {
    await expect(
      getSessionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getSession',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects non-empty params objects', async () => {
    await expect(
      getSessionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getSession',
          params: {
            unexpected: true,
          } as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });
});
