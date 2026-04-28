import type { SnapState } from '../../types/snapState';
import { dialogService } from '../dialog-service';
import { eventBus } from '../event-bus';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { requestAccountsHandler } from './requestAccounts';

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
    requireScope: jest.fn(),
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

describe('requestAccountsHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('connects and returns accounts in one call', async () => {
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
      scopes: ['accounts:read', 'network:read', 'accounts:request'],
      status: 'connected',
    });
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'accounts:request'],
      status: 'connected',
    });

    const result = await requestAccountsHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_requestAccounts',
        params: {
          scopes: ['accounts:request'],
          networkChainId: '0x1',
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmConnect).toHaveBeenCalled();
    expect(mockedEventBus.publish).toHaveBeenCalledWith(
      'cip103.sessionCreated',
      'https://example.com',
      expect.any(Object),
      'session-1',
    );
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
      session: {
        id: 'session-1',
        origin: 'https://example.com',
        version: 1,
        createdAt: '2025-01-01T00:00:00.000Z',
        updatedAt: '2025-01-01T00:00:00.000Z',
        networkChainId: '0x1',
        accountAddresses: ['0xabc'],
        scopes: ['accounts:read', 'network:read', 'accounts:request'],
        status: 'connected',
      },
    });
  });
});
