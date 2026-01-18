import type { SnapConfig } from '@metamask/snaps-cli';
import { resolve } from 'path';
import { merge } from '@metamask/snaps-cli';


// eslint-disable-next-line @typescript-eslint/no-require-imports,@typescript-eslint/no-var-requires
require('dotenv').config();

const config: SnapConfig = {
  bundler: 'webpack',
  input: resolve(__dirname, 'src/index.tsx'),
  server: {
    port: 8081,
  },
  environment: {
    /* eslint-disable */
    SNAP_ENV: process.env.SNAP_ENV ?? 'prod',
    VOYAGER_API_KEY: process.env.VOYAGER_API_KEY ?? '',
    DIN_API_KEY: process.env.DIN_API_KEY ?? '',
    STARKSCAN_API_KEY: process.env.STARKSCAN_API_KEY ?? '',
    LOG_LEVEL: process.env.LOG_LEVEL ?? '0',
    WALLET_API_BASE: process.env.WALLET_API_BASE ?? '',
    PARTY_HINT: process.env.PARTY_HINT ?? 'nodefortress',
    /* eslint-disable */
  },
  polyfills: true,
  sourceMap: true,
};

export default config;
