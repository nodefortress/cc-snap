import { Cip103InvalidParamsError, Cip103UnauthorizedError } from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { getAccountsHandler } from './getAccounts';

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

describe('getAccountsHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('rejects requests without an active authorized session', async () => {
    mockedSessionManager.requireScope.mockRejectedValue(
      new Cip103UnauthorizedError('No active CIP-0103 session found'),
    );

    await expect(
      getAccountsHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getAccounts',
          params: {},
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'accounts:read',
    );
  });

  it('returns only accounts authorized by the session on the session network', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xbbb', '0xaaa'],
      scopes: ['accounts:read', 'network:read'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [
        {
          address: '0xbbb',
          publicKey: '0xpub-b',
          addressSalt: '0xsalt-b',
          addressIndex: 1,
          chainId: '0x1',
          accountName: 'Second',
        },
        {
          address: '0xaaa',
          publicKey: '0xpub-a',
          addressSalt: '0xsalt-a',
          addressIndex: 0,
          chainId: '0x1',
          accountName: 'First',
        },
        {
          address: '0xccc',
          publicKey: '0xpub-c',
          addressSalt: '0xsalt-c',
          addressIndex: 2,
          chainId: '0x1',
          accountName: 'Unauthorized',
        },
        {
          address: '0xaaa',
          publicKey: '0xpub-a-other-network',
          addressSalt: '0xsalt-a2',
          addressIndex: 0,
          chainId: '0x2',
          accountName: 'Wrong Network',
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

    const result = await getAccountsHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getAccounts',
        params: {},
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual([
      {
        primary: true,
        partyId: '0xaaa',
        status: 'allocated',
        hint: 'First',
        publicKey: '0xpub-a',
        namespace: '0xpub-a',
        networkId: '0x1',
        signingProviderId: '@nodefortress/cc-snap',
      },
      {
        primary: false,
        partyId: '0xbbb',
        status: 'allocated',
        hint: 'Second',
        publicKey: '0xpub-b',
        namespace: '0xpub-b',
        networkId: '0x1',
        signingProviderId: '@nodefortress/cc-snap',
      },
    ]);
  });

  it('supports empty params when omitted', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      accountAddresses: [],
      scopes: ['accounts:read', 'network:read'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);

    const result = await getAccountsHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_getAccounts',
      },
      { origin: 'https://example.com' },
    );

    expect(result).toStrictEqual([]);
  });

  it('rejects non-object params', async () => {
    await expect(
      getAccountsHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getAccounts',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects non-empty params objects', async () => {
    await expect(
      getAccountsHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_getAccounts',
          params: {
            unexpected: true,
          } as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });
});
