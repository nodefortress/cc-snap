import { Transaction } from 'types';
import { ethers } from 'ethers';
import { useEffect, useState } from 'react';
import { useAppSelector } from 'hooks/redux';
import { AssetQuantity } from 'components/ui/molecule/AssetQuantity';
import {
  Column,
  Description,
  IconStyled,
  Label,
  Left,
  LeftIcon,
  Middle,
  Right,
  Status,
  Wrapper,
} from './TransactionListItem.style';
import {
  getIcon,
  getTranslationNameForTxnType,
  getTxnDate,
  getTxnFailureReason,
  getTxnStatus,
  getTxnType,
  getTxnValues,
  TxnType,
} from './types';
import { getHumanReadableAmount, openExplorerTab } from 'utils/utils';
import { useMultiLanguage } from 'services';
import { ETH_TOKEN_ADDR } from 'utils/constants';

interface Props {
  transaction: Transaction;
}

function shortenHash(str: string, start = 15, end = 15) {
  if (str.length <= start + end + 3) {
    // Too short to meaningfully shorten, just return as-is
    return str;
  }

  const prefix = str.slice(0, start);
  const suffix = str.slice(-end);
  return `${prefix}...${suffix}`;
}

export const TransactionListItemView = ({ transaction }: Props) => {
  const { translate } = useMultiLanguage();
  const erc20TokenBalances = useAppSelector(
    (state) => state.wallet.erc20TokenBalances,
  );
  const erc20TokenBalanceSelected = useAppSelector(
    (state) => state.wallet.erc20TokenBalanceSelected,
  );
  const locale = useAppSelector((state) => state.wallet.locale);
  const [currencySymbol, setCurrencySymbol] = useState('N/A');
  const [txnValue, setTxnValue] = useState('0');
  const [txnUsdValue, setTxnUsdValue] = useState('0.00');
  const tokenAddress = erc20TokenBalanceSelected.instrumentAdmin;

  const walletAddress =  useAppSelector((state) => state.wallet.currentAccount.address);

  useEffect(() => {
    const fetchData = async () => {
      // Find the matching token
      const foundToken = erc20TokenBalances.find((token) =>
        token.instrumentAdmin === ETH_TOKEN_ADDR
      );
      console.log('foundToken', foundToken);
      if (foundToken) {
        const txnValues = getTxnValues(
          transaction,
          foundToken.decimals,
          foundToken.usdPrice,
          tokenAddress,
          walletAddress
        );
        console.log('txnValues', txnValues);
        setTxnValue(txnValues.txnValue);
        setTxnUsdValue(txnValues.txnUsdValue);
        setCurrencySymbol(foundToken.symbol);
      }
    };
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const txnName = getTxnType(transaction, tokenAddress);
  const txnNameTranslated = getTranslationNameForTxnType(txnName, translate);
  const txnDate = getTxnDate(transaction, locale);
  const txnStatus = getTxnStatus(transaction);
  const txnToFromLabel = '';
  const txnFailureReason = getTxnFailureReason(transaction);
  return (
    <Wrapper
      onClick={() =>
        openExplorerTab(transaction.updateId, 'updates', transaction.chainId)
      }
    >
      <Left>
        <LeftIcon>
          <IconStyled transactionname={txnName} icon={getIcon(txnName)} />
        </LeftIcon>
        <Column>
          <Label>{transaction.updateId}</Label>
          <Description>
            {txnDate}
            <br />
            <Status status={transaction.executionStatus}>
              {txnStatus}
              {txnFailureReason}
            </Status>
          </Description>
        </Column>
      </Left>
      <Middle>{txnToFromLabel} </Middle>
      <Right>
        
          <AssetQuantity
            currency={currencySymbol}
            currencyValue={txnValue}
            USDValue={txnUsdValue}
          />
        
      </Right>
    </Wrapper>
  );
};
