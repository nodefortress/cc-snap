import typedDataExample from '../__tests__/fixture/typedDataExample.json';
import { generateAccounts } from '../__tests__/helper';
import { CANTON_MAINNET_NETWORK, CANTON_CHAIN_ID } from '../utils/constants';
import { InvalidRequestParamsError } from '../utils/exceptions';
import * as starknetUtils from '../utils/starknetUtils';
import { setupAccountController } from './__tests__/helper';
import { verifySignature } from './verify-signature';
import type { VerifySignatureParams } from './verify-signature';

jest.mock('../utils/snap');
jest.mock('../utils/logger');

describe('verifySignature', () => {
  const network = CANTON_MAINNET_NETWORK;

  const setupVerifySignatureTest = async () => {
    const { account } = await setupAccountController({
      network,
    });

    const request = {
      chainId: network.chainId as string,
      address: account.address,
      typedDataMessage: typedDataExample,
    };

    return {
      request,
      account,
    };
  };

  it('returns true if the signature is correct', async () => {
    const { account, request } = await setupVerifySignatureTest();

    const signature = await starknetUtils.signMessage(
      account.privateKey,
      typedDataExample,
      account.address,
    );

    const result = await verifySignature.execute({
      ...request,
      signature,
    });

    expect(result).toBe(true);
  });

  it('returns false if the signature is incorrect', async () => {
    const { account } = await setupAccountController({
      network,
    });

    const [invalidSignatureAccount] = await generateAccounts(
      network.chainId,
      1,
    );

    const invalidSignature = await starknetUtils.signMessage(
      invalidSignatureAccount.privateKey,
      typedDataExample,
      invalidSignatureAccount.address,
    );

    const request = {
      chainId: CANTON_CHAIN_ID,
      address: account.address,
      typedDataMessage: typedDataExample,
      signature: invalidSignature,
    };

    const result = await verifySignature.execute({
      ...request,
      signature: invalidSignature,
    });

    expect(result).toBe(false);
  });

  it('throws `InvalidRequestParamsError` when request parameter is not correct', async () => {
    await expect(
      verifySignature.execute({} as unknown as VerifySignatureParams),
    ).rejects.toThrow(InvalidRequestParamsError);
  });
});
