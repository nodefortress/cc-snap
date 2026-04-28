import type { SnapState } from '../../types/snapState';
import { getEd25519Deriver } from '../../utils/snap';
import {
  getKeysFromAddress,
  signMessage,
} from '../../utils/starknetUtils';
import { dialogService } from '../dialog-service';
import {
  Cip103InvalidParamsError,
  Cip103UnauthorizedError,
} from '../errors';
import { sessionManager } from '../session-manager';
import { getCip103State } from '../state';
import { signMessageHandler } from './signMessage';

jest.mock('../../utils/snap', () => ({
  getEd25519Deriver: jest.fn(),
}));

jest.mock('../../utils/starknetUtils', () => ({
  getKeysFromAddress: jest.fn(),
  signMessage: jest.fn(),
}));

jest.mock('../dialog-service', () => ({
  dialogService: {
    confirmSignMessage: jest.fn(),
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
const mockedSignMessage = signMessage as jest.MockedFunction<typeof signMessage>;
const mockedDialogService = dialogService as jest.Mocked<typeof dialogService>;
const mockedSessionManager = sessionManager as jest.Mocked<
  typeof sessionManager
>;
const mockedGetCip103State = getCip103State as jest.MockedFunction<
  typeof getCip103State
>;

describe('signMessageHandler', () => {
  const messagePayload = {
    domain: { name: 'Example' },
    types: {
      StarkNetDomain: [{ name: 'name', type: 'felt' }],
      Message: [{ name: 'contents', type: 'felt' }],
    },
    primaryType: 'Message',
    message: { contents: '1' },
  };

  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('signs a message for a session-authorized account', async () => {
    mockedSessionManager.requireScope.mockResolvedValue({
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
    mockedDialogService.confirmSignMessage.mockResolvedValue();
    mockedGetEd25519Deriver.mockResolvedValue(jest.fn() as any);
    mockedGetKeysFromAddress.mockResolvedValue({
      privateKey: 'private-key',
    } as any);
    mockedSignMessage.mockResolvedValue(['111', '222'] as any);

    const result = await signMessageHandler(
      {
        jsonrpc: '2.0',
        id: 1,
        method: 'cip103_signMessage',
        params: {
          accountAddress: '0xabc',
          networkChainId: '0x1',
          message: messagePayload as any,
        },
      },
      { origin: 'https://example.com' },
    );

    expect(mockedSessionManager.requireScope).toHaveBeenCalledWith(
      'https://example.com',
      'message:sign',
    );
    expect(mockedDialogService.confirmSignMessage).toHaveBeenCalledWith({
      origin: 'https://example.com',
      accountAddress: '0xabc',
      networkChainId: '0x1',
      message: messagePayload,
    });
    expect(mockedSignMessage).toHaveBeenCalledWith(
      'private-key',
      messagePayload,
      '0xabc',
    );
    expect(result).toStrictEqual({
      signature: JSON.stringify(['111', '222']),
    });
  });

  it('rejects non-object params', async () => {
    await expect(
      signMessageHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signMessage',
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
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      status: 'connected',
    });
    mockedGetCip103State.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    } as SnapState);

    await expect(
      signMessageHandler(
        {
          jsonrpc: '2.0',
          id: 1,
          method: 'cip103_signMessage',
          params: {
            accountAddress: '0xabc',
            message: messagePayload as any,
          },
        },
        { origin: 'https://example.com' },
      ),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });
});
