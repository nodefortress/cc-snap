import type {
  ApiParams,
  GetAllBalancesRequestParams,
} from './types/snapApi';
import { logger } from './utils/logger';
import { toJson } from './utils/serializer';
import { getNetworkFromChainId } from './utils/snapUtils';
import { createAccountService } from './utils/factory';
import { getNonce } from './utils/keyPair';
import { WalletApi } from './wallet/account/walletApi';

/**
 *
 * @param params
 */
export async function getAllBalances(params: ApiParams) {
  try {
    const { state, requestParams } = params;
    const requestParamsObj = requestParams as GetAllBalancesRequestParams;

    console.log('getAllBalances() requestParamsObj:', requestParamsObj);

    if (!requestParamsObj.userAddress) {
      throw new Error(
        `The given user address need to be non-empty string, got: ${toJson(
          requestParamsObj,
        )}`,
      );
    }

    const { userAddress } = requestParamsObj;
    const network = getNetworkFromChainId(state, requestParamsObj.chainId);

    logger.log(
      `getAllBalances:\nuserAddress: ${userAddress}`,
    );
    
    const accountService = createAccountService(network);
    const account = await accountService.deriveAccountByAddress(userAddress);

    const nonce = getNonce(
      account.publicKey,
      account.privateKey
    );

    const balanceLatest = await WalletApi.getAllBalances(
      userAddress,
      network,
      nonce
    );

    logger.log(`getAllBalances:\nresp: ${toJson(balanceLatest)}`);

    return {
        partyId: balanceLatest.partyId,
        balances: balanceLatest.balances.map((balance) => {
          balance.instrument.chainId = requestParamsObj.chainId;
          return {
            instrument: balance.instrument,
            balance: balance.balance.toString(),
          }
        }),
    };
  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}
