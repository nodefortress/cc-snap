import type { Json } from '@metamask/snaps-sdk';
import { DialogType } from '@metamask/snaps-sdk';

import { getProvider } from '../utils/snap';
import { DialogService, dialogService } from './dialog-service';
import { Cip103UserRejectedRequestError } from './errors';

jest.mock('../utils/snap', () => ({
  getProvider: jest.fn(),
}));

const mockedGetProvider = getProvider as jest.MockedFunction<
  typeof getProvider
>;

describe('DialogService', () => {
  let service: DialogService;
  let request: jest.Mock;

  beforeEach(() => {
    jest.resetAllMocks();
    request = jest.fn();
    mockedGetProvider.mockReturnValue({ request } as any);
    service = new DialogService();
  });

  it('exports a shared dialogService instance', () => {
    expect(dialogService).toBeInstanceOf(DialogService);
  });

  it('renders a connect consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmConnect({
      origin: 'https://example.com',
      networkChainId: '0x1',
      accountAddresses: ['0xabc', '0xdef'],
      scopes: ['accounts:read', 'message:sign'],
    });

    expect(request).toHaveBeenCalledWith({
      method: 'snap_dialog',
      params: {
        type: DialogType.Confirmation,
        content: expect.objectContaining({ type: 'panel' }),
      },
    });
  });

  it('renders a scope expansion consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmScopeExpansion({
      origin: 'https://example.com',
      currentScopes: ['accounts:read', 'network:read'],
      requestedScopes: ['accounts:read', 'network:read', 'transaction:sign'],
      networkChainId: '0x1',
    });

    expect(request).toHaveBeenCalledTimes(1);
    expect(request.mock.calls[0][0]).toMatchObject({
      method: 'snap_dialog',
      params: {
        type: DialogType.Confirmation,
      },
    });
  });

  it('renders a disconnect consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmDisconnect({
      origin: 'https://example.com',
    });

    expect(request).toHaveBeenCalledTimes(1);
  });

  it('renders a sign message consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmSignMessage({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      message: {
        hello: 'world',
      } as Json,
    });

    expect(request).toHaveBeenCalledWith({
      method: 'snap_dialog',
      params: {
        type: DialogType.Confirmation,
        content: expect.objectContaining({ type: 'panel' }),
      },
    });
  });

  it('renders a sign transaction consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmSignTransaction({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      transaction: {
        to: '0xdef',
        amount: '1',
      },
    });

    expect(request).toHaveBeenCalledTimes(1);
  });

  it('renders a propose transaction consent dialog', async () => {
    request.mockResolvedValue(true);

    await service.confirmProposeTransaction({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      transaction: {
        to: '0xdef',
        amount: '1',
      },
    });

    expect(request).toHaveBeenCalledTimes(1);
  });

  it('throws a CIP-0103 user rejected error when connect is rejected', async () => {
    request.mockResolvedValue(false);

    await expect(
      service.confirmConnect({
        origin: 'https://example.com',
        scopes: ['accounts:read'],
      }),
    ).rejects.toMatchObject({
      code: 4001,
      message: 'User rejected the CIP-0103 connection request',
      data: {
        origin: 'https://example.com',
        scopes: ['accounts:read'],
        networkChainId: undefined,
      },
    });
  });

  it('throws a CIP-0103 user rejected error when message signing is rejected', async () => {
    request.mockResolvedValue(false);

    await expect(
      service.confirmSignMessage({
        origin: 'https://example.com',
        accountAddress: '0xabc',
        message: 'hello',
      }),
    ).rejects.toBeInstanceOf(Cip103UserRejectedRequestError);
  });
});
