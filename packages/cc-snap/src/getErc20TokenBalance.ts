import type {
  ApiParams,
  GetErc20TokenBalanceRequestParams,
} from './types/snapApi';
import { BlockIdentifierEnum } from './utils/constants';
import { logger } from './utils/logger';
import { toJson } from './utils/serializer';
import { getNetworkFromChainId } from './utils/snapUtils';
import { createAccountService } from './utils/factory';
import { WalletApi } from './wallet/account/walletApi';
import { getNonce } from './utils/keyPair';

/**
 *
 * @param params
 */
export async function getErc20TokenBalance(params: ApiParams) {
  try {
    const { state, requestParams } = params;
    const requestParamsObj = requestParams as GetErc20TokenBalanceRequestParams;

    console.log('getErc20TokenBalance() requestParamsObj:', requestParamsObj);

    if (!requestParamsObj.tokenAddress || !requestParamsObj.userAddress) {
      throw new Error(
        `The given token address and user address need to be non-empty string, got: ${toJson(
          requestParamsObj,
        )}`,
      );
    }

    // Get the erc20 and user account contract addresses
    const erc20Address = requestParamsObj.tokenAddress;
    const { userAddress } = requestParamsObj;
    const network = getNetworkFromChainId(state, requestParamsObj.chainId);

    logger.log(
      `getErc20Balance:\nerc20Address: ${erc20Address}\nuserAddress: ${userAddress}`,
    );

    const accountService = createAccountService(network);
    const account = await accountService.deriveAccountByAddress(userAddress);

    // const nonce = getNonce(publicKey, privateKey);
    console.log('getErc20TokenBalance() state:', state);
    console.log('getErc20TokenBalance() state:', JSON.stringify(state, null, 2));

    const nonce = getNonce(
      account.publicKey,
      account.privateKey
    );

    const balanceLatest = await WalletApi.getBalance(
      userAddress,
      erc20Address,
      network,
      nonce
    );

    const resp = {
      balance: balanceLatest.balance,
    };

    logger.log(`getErc20Balance:\nresp: ${toJson(resp)}`);

    return resp;
  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}
