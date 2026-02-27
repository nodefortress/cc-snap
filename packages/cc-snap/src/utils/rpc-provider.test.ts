import { constants } from 'starknet';

import { Config } from '../config';
import { CANTON_CHAIN_ID } from './constants';
import { getRPCUrl } from './rpc-provider';

describe('getRPCUrl', () => {
  beforeEach(function () {
    Config.rpcApiKey = 'API_KEY';
  });
  afterEach(function () {
    Config.rpcApiKey = '';
  });

  it('returns Canton Mainnet RPC URL if chain id is Canton Mainnet', () => {
    expect(getRPCUrl(CANTON_CHAIN_ID)).toBe(
      `https://starknet-mainnet.infura.io/v3/${Config.rpcApiKey}`,
    );
  });

  it('returns Sepolia RPC URL if chain id is not either Canton Mainnet or Sepolia', () => {
    expect(getRPCUrl('0x534e5f474f45524c49')).toBe(
      `https://starknet-sepolia.infura.io/v3/${Config.rpcApiKey}`,
    );
  });

  it('returns Sepolia RPC URL if chain id is Sepolia', () => {
    expect(getRPCUrl(constants.StarknetChainId.SN_SEPOLIA)).toBe(
      `https://starknet-sepolia.infura.io/v3/${Config.rpcApiKey}`,
    );
  });
});

describe('isEnableRPCV8', () => {
  it('returns true for Sepolia', () => {
    expect(Config.enableRPCV8[constants.StarknetChainId.SN_SEPOLIA]).toBe(true);
  });

  it('returns true for Canton Mainnet', () => {
    expect(Config.enableRPCV8[CANTON_CHAIN_ID]).toBe(true);
  });
});
