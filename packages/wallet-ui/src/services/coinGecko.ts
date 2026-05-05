import { Erc20Token } from 'types';
import { COINGECKO_API, TOKENS } from 'utils/constants';
import { fetchWithTimeout } from 'utils/utils';

export const getAssetPriceUSD = async (asset: Erc20Token) => {
  console.log('getAssetPriceUSD asset', asset);
  const chainTokens = TOKENS[asset.chainId];
  const coingeckoId = asset.isNative
    ? chainTokens?.native?.coingeckoId
    : chainTokens?.byAdmin?.[asset.instrumentAdmin]?.coingeckoId;
  if (coingeckoId) {
    const url =
      COINGECKO_API + '/simple/price?ids=' + coingeckoId + '&vs_currencies=usd';
    try {
      const result = await fetchWithTimeout(url);
      const resultJson = await result.json();
      if (resultJson[coingeckoId]?.usd) {
        return resultJson[coingeckoId].usd;
      }
    } catch (err) {
      console.log(err);
      return undefined;
    }
  }
  return undefined;
};
