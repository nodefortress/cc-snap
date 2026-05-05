import type { Cip56Token, Network } from '../types/snapState';

export const VOYAGER_API_TXN_URL_SUFFIX = '/api/txn';
export const VOYAGER_API_TXNS_URL_SUFFIX = '/api/txns';

export const DEFAULT_DECIMAL_PLACES = 18;
export const DEFAULT_GET_TXNS_PAGE_SIZE = 10;
export const DEFAULT_GET_TXNS_LAST_NUM_OF_DAYS = 10;
export const MAXIMUM_NETWORK_NAME_LENGTH = 64;
export const MAXIMUM_TOKEN_NAME_LENGTH = 64;
export const MAXIMUM_TOKEN_SYMBOL_LENGTH = 16;

export const TRANSFER_SELECTOR_HEX =
  '0x83afd3f4caedc6eebf44246fe54e38c95e3179a5ec9ea81740eca5b482d12e';
export const UPGRADE_SELECTOR_HEX =
  '0xf2f7c15cbe06c8d94597cd91fd7f3369eae842359235712def5584f8d270cd';

export const ACCOUNT_CLASS_HASH_LEGACY =
  '0x033434ad846cdd5f23eb73ff09fe6fddd568284a0fb7d1be20ee482f044dabe2'; // from argent-x repo
export const ACCOUNT_CLASS_HASH =
  '0x29927c8af6bccf3f6fda035981e765a7bdbf18a2dc0d630494f8758aa908e2b'; // from argent-x repo

/**
 * Canton Network Mainnet Chain ID.
 *
 * @see {@link /docs/canton-network-chain-id.md} for detailed documentation
 */
export const CANTON_CHAIN_ID = '0x63616e746f6e3a6d61696e6e6574' as const;

/**
 * Default Canton network.
 *
 * The display `name` can be overridden at build time via the `NETWORK_NAME`
 * env var. The wallet-api endpoint is overridden separately via
 * `WALLET_API_BASE` (see `Config.walletApiBase`).
 *
 * `nodeUrl` is intentionally left empty. The snap never talks to the
 * Ledger API directly — all ledger requests go through wallet-api's
 * `/cip103/ledger-api` proxy. The authoritative Ledger API URL is owned
 * by wallet-api (configured via `CIP103_LEDGER_API_URL` on the backend)
 * and advertised to dApps through `GET /cip103/network`.
 */
export const CANTON_MAINNET_NETWORK: Network = {
  // eslint-disable-next-line no-restricted-globals
  name: process.env.NETWORK_NAME || 'Canton Mainnet',
  chainId: CANTON_CHAIN_ID,
  baseUrl: 'https://ccexplorer.io',
  nodeUrl: '',
  accountClassHash: '',
};

// Keep this constants for unit test
export const STARKNET_TESTNET_NETWORK: Network = {
  name: 'Goerli Testnet (deprecated)',
  chainId: '0x534e5f474f45524c49',
  baseUrl: '',
  nodeUrl: '',
  accountClassHash: '',
};

/**
 * Static fallback for the mainnet native token. Used ONLY when wallet-api's
 * `/token/native` endpoint is unreachable. The authoritative value (which
 * differs between devnet/testnet/mainnet) comes from wallet-api at runtime.
 */
export const CC_MAINNET: Cip56Token = {
  id: 'Amulet',
  name: 'Canton Coin',
  symbol: 'CC',
  decimals: 10,
  instrumentAdmin:
    'DSO::1220b1431ef217342db44d516bb9befde802be7d8899637d290895fa58880f19accc',
  chainId: CANTON_MAINNET_NETWORK.chainId,
  isNative: true,
};

// export const STRK_MAINNET: Cip56Token = {
//   address: '0x04718f5a0fc34cc1af16a1cdee98ffb20c31f5cd61d6ab07201858f4287c938d',
//   name: 'Starknet Token',
//   symbol: 'STRK',
//   decimals: 18,
//   chainId: CANTON_MAINNET_NETWORK.chainId,
// };

export const PRELOADED_TOKENS = [CC_MAINNET];

export const PRELOADED_NETWORKS = [CANTON_MAINNET_NETWORK];

export const PROXY_CONTRACT_HASH =
  '0x25ec026985a3bf9d0cc1fe17326b245dfdc3ff89b8fde106542a3ea56c5a918'; // for cairo 0 proxy contract

export const MIN_ACC_CONTRACT_VERSION = [0, 3, 0];

export const CAIRO_VERSION = '1';

export const CAIRO_VERSION_LEGACY = '0';

export enum BlockIdentifierEnum {
  Latest = 'latest',
  Pending = 'pending',
}

export enum SnapEnv {
  Dev = 'dev',
  Staging = 'staging',
  Prod = 'prod',
}
