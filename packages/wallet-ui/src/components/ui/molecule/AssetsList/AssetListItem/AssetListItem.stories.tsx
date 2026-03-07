import { Meta } from '@storybook/react';
import { BigNumber } from 'ethers';
import { Erc20TokenBalance } from 'types';
import { CANTON_CHAIN_ID } from 'utils/constants';
import { AssetListItemView } from './AssetListItem.view';

export default {
  title: 'Molecule/AssetListItem',
  component: AssetListItemView,
} as Meta;

const asset: Erc20TokenBalance = {
  amount: BigNumber.from('1000000000000000000'),
  chainId: CANTON_CHAIN_ID,
  decimals: 18,
  name: 'Ether',
  symbol: 'ETH',
  usdPrice: 1000,
  instrumentAdmin: '',
  id: 'Amulet',
};

export const FullWidth = () => <AssetListItemView asset={asset} />;

export const SmallWidth = () => {
  return (
    <div style={{ width: '30%' }}>
      <AssetListItemView asset={asset} />
    </div>
  );
};
