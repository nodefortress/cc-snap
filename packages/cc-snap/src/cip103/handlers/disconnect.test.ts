import { dialogService } from '../dialog-service';
import { Cip103InvalidParamsError } from '../errors';
import { eventBus } from '../event-bus';
import { sessionManager } from '../session-manager';
import { disconnectHandler } from './disconnect';

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmDisconnect: jest.fn(),
  },
}));

jest.mock('../event-bus', () => ({
  eventBus: {
    publish: jest.fn(),
  },
}));

jest.mock('../session-manager', () => ({
  sessionManager: {
    requireScope: jest.fn(),
    disconnectSession: jest.fn(),
  },
}));

const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedEventBus = eventBus as jest.Mocked<typeof eventBus>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;

describe('disconnectHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('disconnects the active session after user approval', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'session:disconnect'],
      status: 'connected',
    });
    mockedDialogService.confirmDisconnect.mockResolvedValue();
    mockedSessionManager.disconnectSession.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-02T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'session:disconnect'],
      status: 'disconnected',
    });

    const result = await disconnectHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_disconnect',
        params: {},
      },
      { origin: 'https://example.com' },
    );

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'session:disconnect',
    );
    expect(mockedDialogService.confirmDisconnect).toHaveBeenCalledWith({
      origin: 'https://example.com',
    });
    expect(mockedSessionManager.disconnectSession).toHaveBeenCalledWith(
      'https://example.com',
    );
    expect(mockedEventBus.publish).toHaveBeenCalledWith(
      'cip103.sessionDisconnected',
      'https://example.com',
      {
        accountAddresses: ['0xabc'],
        networkChainId: '0x1',
        scopes: ['accounts:read', 'network:read', 'session:disconnect'],
        status: 'disconnected',
      },
      'session-1',
    );
    expect(result).toStrictEqual({
      disconnected: true,
    });
  });

  it('rejects non-object params', async () => {
    await expect(
      disconnectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_disconnect',
          params: 'invalid' as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });

  it('rejects non-empty object params', async () => {
    await expect(
      disconnectHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_disconnect',
          params: {
            unexpected: true,
          } as any,
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103InvalidParamsError);
  });
});
