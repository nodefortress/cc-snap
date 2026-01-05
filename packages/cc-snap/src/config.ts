import { constants } from 'starknet';

import type { Cip56Token, Network } from './types/snapState';
import {
  SnapEnv,
  CANTON_MAINNET_NETWORK,
  CC_MAINNET,
} from './utils/constants';
import { LogLevel } from './utils/logger';

export type SnapConfig = {
  logLevel: string;
  snapEnv: SnapEnv;
  defaultNetwork: Network;
  availableNetworks: Network[];
  walletApiBase: string;
  partyHint: string;
  preloadTokens: Cip56Token[];
  rpcApiKey: string;
  explorer: {
    [key: string]: string;
  };
  enableRPCV8: {
    [key: string]: boolean;
  };
  dataClient: {
    [key: string]: {
      apiKey: string | undefined;
    };
  };
  transaction: {
    list: {
      txnsInLastNumOfDays: number;
    };
  };
  account: {
    defaultAccountIndex: number;
  };
};

export enum DataClient {
  STARKSCAN = 'starkscan',
}

export const Config: SnapConfig = {
  // eslint-disable-next-line no-restricted-globals
  logLevel: process.env.LOG_LEVEL ?? LogLevel.OFF.valueOf().toString(),
  // eslint-disable-next-line no-restricted-globals
  snapEnv: (process.env.SNAP_ENV ?? SnapEnv.Prod) as unknown as SnapEnv,

  defaultNetwork: CANTON_MAINNET_NETWORK,

  availableNetworks: [
    CANTON_MAINNET_NETWORK,
  ],

  walletApiBase: process.env.WALLET_API_BASE ?? '',

  partyHint: process.env.PARTY_HINT ?? 'nodefortress',

  transaction: {
    list: {
      txnsInLastNumOfDays: 10,
    },
  },

  // eslint-disable-next-line no-restricted-globals
  rpcApiKey: process.env.DIN_API_KEY ?? '',

  explorer: {
    [constants.StarknetChainId.SN_MAIN]:
      // eslint-disable-next-line no-template-curly-in-string
      'https://ccexplorer.io/parties/${address}',
    // [constants.StarknetChainId.SN_SEPOLIA]:
    //   // eslint-disable-next-line no-template-curly-in-string
    //   'https://sepolia.voyager.online/contract/${address}',
  },

  enableRPCV8: {
    [constants.StarknetChainId.SN_MAIN]: true,
    // [constants.StarknetChainId.SN_SEPOLIA]: true,
  },

  dataClient: {
    [DataClient.STARKSCAN]: {
      // eslint-disable-next-line no-restricted-globals
      apiKey: process.env.STARKSCAN_API_KEY,
    },
  },

  preloadTokens: [
    CC_MAINNET,
  ],

  account: {
    defaultAccountIndex: 0,
  },
};
