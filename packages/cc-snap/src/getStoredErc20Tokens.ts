import type {
  ApiParams,
  GetStoredErc20TokensRequestParams,
} from './types/snapApi';
import type { Cip56Token } from './types/snapState';
import { CANTON_CHAIN_ID, PRELOADED_TOKENS } from './utils/constants';
import { logger } from './utils/logger';
import { toJson } from './utils/serializer';
import { getErc20Tokens, getNetworkFromChainId } from './utils/snapUtils';
import { WalletApi } from './wallet/account/walletApi';

/**
 * Fetch the network-specific native token (Amulet) from wallet-api so the
 * client gets the right `instrumentAdmin` for whatever environment
 * (devnet/testnet/mainnet) wallet-api is configured against. Falls back to
 * the static `PRELOADED_TOKENS` if wallet-api is unreachable.
 *
 * @param chainId - The chain id to tag the token with.
 */
async function fetchNativeTokens(chainId: string): Promise<Cip56Token[]> {
  try {
    const native = await WalletApi.getNativeToken();
    return [
      {
        id: native.id,
        name: native.name,
        symbol: native.symbol,
        decimals: native.decimals,
        instrumentAdmin: native.instrumentAdmin,
        chainId,
        isNative: true,
      } as Cip56Token,
    ];
  } catch (err) {
    logger.error(
      'fetchNativeTokens: falling back to PRELOADED_TOKENS due to error:',
      err,
    );
    return PRELOADED_TOKENS;
  }
}

/**
 *
 * @param params
 */
export async function getStoredErc20Tokens(params: ApiParams) {
  try {
    const { state, requestParams } = params;
    const requestParamsObj = requestParams as GetStoredErc20TokensRequestParams;

    const network = getNetworkFromChainId(state, requestParamsObj.chainId);

    const stored = getErc20Tokens(state, network.chainId);
    const native = await fetchNativeTokens(network.chainId);

    // Native first; then any user-added tokens that aren't the native one.
    // We filter by BOTH instrumentAdmin AND id so that stale Amulet entries
    // (e.g. mainnet DSO admin persisted on a devnet install) are excluded.
    const nativeAdmins = new Set(native.map((t) => t.instrumentAdmin));
    const nativeIds = new Set(native.map((t) => t.id));
    const merged = [
      ...native,
      ...stored.filter(
        (t) => !nativeAdmins.has(t.instrumentAdmin) && !nativeIds.has(t.id),
      ),
    ];

    logger.log(`getStoredErc20Tokens: erc20Tokens:\n${toJson(merged, 2)}`);

    return merged;
  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}

/**
 *
 * @param params
 */
export async function getDefaultTokens(params: ApiParams) {
  try {
    return await fetchNativeTokens(CANTON_CHAIN_ID);
  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}
