
import typedDataExample from '../__tests__/fixture/typedDataExample.json';
import { CANTON_MAINNET_NETWORK } from '../utils/constants';
import {
  UserRejectedOpError,
  InvalidRequestParamsError,
} from '../utils/exceptions';
import * as starknetUtils from '../utils/starknetUtils';
import {
  setupAccountController,
  mockRenderSignMessageUI,
} from './__tests__/helper';
import { signMessage } from './sign-message';
import type { SignMessageParams } from './sign-message';

jest.mock('../utils/snap');
jest.mock('../utils/logger');

describe('signMessage', () => {
  const network = CANTON_MAINNET_NETWORK;

  const setupSignMessageTest = async () => {
    const { account } = await setupAccountController({
      network,
    });

    const { confirmDialogSpy } = mockRenderSignMessageUI();

    const request = {
      chainId: network.chainId as string,
      address: account.address,
      typedDataMessage: typedDataExample,
    };

    return {
      request,
      account,
      confirmDialogSpy,
    };
  };

  it('signs message correctly', async () => {
    const { account, request } = await setupSignMessageTest();

    const expectedResult = await starknetUtils.signMessage(
      account.privateKey,
      typedDataExample,
      account.address,
    );

    const result = await signMessage.execute(request);

    expect(result).toStrictEqual(expectedResult);
  });

  it('renders confirmation dialog', async () => {
    const { account, request, confirmDialogSpy } = await setupSignMessageTest();

    await signMessage.execute(request);

    expect(confirmDialogSpy).toHaveBeenCalledWith({
      address: account.address,
      chainId: network.chainId as string,
      typedDataMessage: typedDataExample,
    });
  });

  it('throws `UserRejectedOpError` if user denied the operation', async () => {
    const { request, confirmDialogSpy } = await setupSignMessageTest();

    confirmDialogSpy.mockResolvedValue(false);

    await expect(signMessage.execute(request)).rejects.toThrow(
      UserRejectedOpError,
    );
  });

  it('throws `InvalidRequestParamsError` when request parameter is not correct', async () => {
    await expect(
      signMessage.execute({} as unknown as SignMessageParams),
    ).rejects.toThrow(InvalidRequestParamsError);
  });
});
