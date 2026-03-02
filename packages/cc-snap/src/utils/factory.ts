import { TransactionService } from '../chain/transaction-service';
import type { AccountStateManager } from '../state/account-state-manager';
import type { TransactionStateManager } from '../state/transaction-state-manager';
import type { Network } from '../types/snapState';
import { AccountService } from '../wallet/account';

/**
 * Create a TransactionService object.
 * 
 * Note: Canton Network does not have a blockchain explorer API like StarkScan.
 * Transactions are retrieved from local state only.
 *
 * @param network - The network.
 * @param [txnStateMgr] - The transaction state manager.
 * @returns A TransactionService object.
 */
export function createTransactionService(
  network: Network,
  txnStateMgr?: TransactionStateManager,
): TransactionService {
  // Canton doesn't use an external data client for transaction history
  // All transactions are stored in local state
  return new TransactionService({
    network,
    txnStateMgr,
  });
}

/**
 * Create a AccountService object.
 *
 * @param network - The network.
 * @param [accountStateMgr] - The `AccountStateManager`.
 * @returns A AccountService object.
 */
export function createAccountService(
  network: Network,
  accountStateMgr?: AccountStateManager,
): AccountService {
  return new AccountService({
    network,
    accountStateMgr,
  });
}
