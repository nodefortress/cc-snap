import { dialogService } from '../dialog-service';
import { Cip103InvalidParamsError, Cip103UnauthorizedError } from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { proposeTransactionHandler } from './proposeTransaction';

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmProposeTransaction: jest.fn(),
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

const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('proposeTransactionHandler', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('confirms and accepts a proposed transaction', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
      id: 'session-1',
      origin: 'https://example.com',
      version: 1,
      createdAt: '2025-01-01T00:00:00.000Z',
      updatedAt: '2025-01-01T00:00:00.000Z',
      networkChainId: '0x1',
      accountAddresses: ['0xabc'],
      scopes: ['accounts:read', 'network:read', 'transaction:propose'],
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
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);
    mockedDialogService.confirmProposeTransaction.mockResolvedValue();

    const result = await proposeTransactionHandler(
      {
        jsonrpc: '2.0',
        id: 7,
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
      },
      { origin: 'https://example.com' },
    );

    expect(mockedDialogService.confirmProposeTransaction).toHaveBeenCalledWith({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      transaction: {
        kind: 'transfer',
        to: '0xdef',
        amount: '1',
      },
    });
    const proposal = result as { status: string; proposalId: string };
    expect(proposal.status).toBe('accepted');
    expect(proposal.proposalId).toContain('https://example.com:7:');
  });

  it('rejects non-object params', async () => {
    await expect(
      proposeTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_proposeTransaction',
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
      scopes: ['accounts:read', 'network:read', 'transaction:propose'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      currentNetwork: { chainId: '0x1', name: 'Mainnet' },
      cip103: { sessions: {}, audit: { entries: [] } },
    } as any);

    await expect(
      proposeTransactionHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_proposeTransaction',
          params: {
            accountAddress: '0xabc',
            transaction: { kind: 'transfer' },
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });
});
