import { Meta } from '@storybook/react';
import { BigNumber } from 'ethers';
import { constants } from 'starknet';
import { AmountInputView } from './AmountInput.view';

export default {
  title: 'Molecule/AmountInput',
  component: AmountInputView,
} as Meta;

const asset = {
  address: '0x049d36570d4e46f48e99674bd3fcc84644ddd6b96f7c741b1562b82f9e004dc7',
  amount: BigNumber.from('1000000000000000000'),
  chainId: constants.StarknetChainId.SN_SEPOLIA,
  decimals: 18,
  name: 'Canton Coin',
  symbol: 'CC',
  usdPrice: 1000,
  id: 'Amulet',
  instrumentAdmin:
    'DSO::1220b1431ef217342db44d516bb9befde802be7d8899637d290895fa58880f19accc',
};

export const Default = () => (
  <AmountInputView label="Amount" asset={asset} isEstimatingGas={false} />
);

export const ErrorView = () => (
  <AmountInputView error label="Amount" asset={asset} isEstimatingGas={false} />
);

export const Disabled = () => (
  <AmountInputView
    disabled
    label="Amount"
    asset={asset}
    isEstimatingGas={false}
  />
);

export const WithHelperText = () => (
  <AmountInputView
    error
    helperText="Helper text"
    label="Amount"
    asset={asset}
    isEstimatingGas={false}
  />
);
