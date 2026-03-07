import { TransactionService } from '../chain/transaction-service';
import { AccountService } from '../wallet/account';
import { CANTON_MAINNET_NETWORK } from './constants';
import {
  createAccountService,
  createTransactionService,
} from './factory';

describe('createTransactionService', () => {
  it('creates a Transaction service without data client', () => {
    expect(
      createTransactionService(CANTON_MAINNET_NETWORK),
    ).toBeInstanceOf(TransactionService);
  });
});

describe('createAccountService', () => {
  it('creates a Account service', () => {
    expect(
      createAccountService(CANTON_MAINNET_NETWORK),
    ).toBeInstanceOf(AccountService);
  });
});
