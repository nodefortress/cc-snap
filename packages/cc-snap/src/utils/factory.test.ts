import { TransactionService } from '../chain/transaction-service';
import { AccountService } from '../wallet/account';
import { STARKNET_SEPOLIA_TESTNET_NETWORK } from './constants';
import {
  createAccountService,
  createTransactionService,
} from './factory';

describe('createTransactionService', () => {
  it('creates a Transaction service without data client', () => {
    expect(
      createTransactionService(STARKNET_SEPOLIA_TESTNET_NETWORK),
    ).toBeInstanceOf(TransactionService);
  });
});

describe('createAccountService', () => {
  it('creates a Account service', () => {
    expect(
      createAccountService(STARKNET_SEPOLIA_TESTNET_NETWORK),
    ).toBeInstanceOf(AccountService);
  });
});
