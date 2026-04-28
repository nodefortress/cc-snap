import type { SnapState } from '../../types/snapState';
import { Cip103InvalidParamsError, Cip103UnauthorizedError } from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { getNetworkHandler } from './getNetwork';

jest.mock('../session-manager', () => ({
  sessionManager: {
    requireScope: jest.fn(),
  },
}));

jest.mock('../state', () => ({
  getCip103State: jest.fn(),
}));

const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('getNetworkHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('rejects requests without an active authorized session', async () => {
    mockedSessionManager.requireScope.mockRejectedValue(
      new Cip103UnauthorizedError('No active CIP-0103 session found'),
    );

    await expect(
      getNetworkHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getNetwork',
          params: {},
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'network:read',
    );
  });

  it('returns the session network when present', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x2',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read'],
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
        {
          chainId: '0x2',
          name: 'Testnet',
          baseUrl: 'https://test.example.com',
          nodeUrl: 'https://node.test.example.com',
          accountClassHash: '0x456',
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
    } as SnapState);

    const result = await getNetworkHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getNetwork',
        params: {},
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual({
      network: {
        chainId: '0x2',
        name: 'Testnet',
      },
    });
  });

  it('falls back to the current network when the session does not pin one', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read'],
      status: 'connected',
    });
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

    const result = await getNetworkHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getNetwork',
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual({
      network: {
        chainId: '0x1',
        name: 'Mainnet',
      },
    });
  });

  it('returns a chainId even when only the session chain is known', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x99',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    } as SnapState);

    const result = await getNetworkHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getNetwork',
        params: {},
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual({
      network: {
        chainId: '0x99',
        name: undefined,
      },
    });
  });

  it('rejects non-object params', async () => {
    await expect(
      getNetworkHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getNetwork',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects non-empty params objects', async () => {
    await expect(
      getNetworkHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getNetwork',
          params: {
            unexpected: true,
          } as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });
});
