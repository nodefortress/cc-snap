import { constants } from 'starknet';

import { TransactionStateManager } from '../state/transaction-state-manager';
import { InvalidRequestParamsError } from '../utils/exceptions';
import * as starknetUtils from '../utils/starknetUtils';
import type {
  ExecuteTxnParams,
  SendTransactionParams,
  SaveDataToStateParams,
} from './execute-txn';
import { executeTxn, ExecuteTxnRpc } from './execute-txn';

jest.mock('../utils/snap');
jest.mock('../utils/logger');

/* eslint-disable @typescript-eslint/naming-convention */

// Expose protected methods for testing
class MockExecuteTxnRpc extends ExecuteTxnRpc {
  public async sendTransaction(arg: SendTransactionParams): Promise<string> {
    return super.sendTransaction(arg);
  }

  public async saveDataToState(arg: SaveDataToStateParams): Promise<void> {
    return super.saveDataToState(arg);
  }

  public async preExecute(arg: ExecuteTxnParams): Promise<void> {
    await super.preExecute(arg);
  }
}

describe('ExecuteTxn', () => {
  describe('sendTransaction', () => {
    it('signs and submits a transaction and returns the updateId', async () => {
      const signAndSubmitSpy = jest.spyOn(
        starknetUtils,
        'signAndSubmitTransaction',
      );
      const expectedUpdateId = 'txn-hash-123';
      signAndSubmitSpy.mockResolvedValue({ updateId: expectedUpdateId });

      const rpc = new MockExecuteTxnRpc({ showInvalidAccountAlert: true });

      const result = await rpc.sendTransaction({
        address: 'party-id-123',
        privateKey: 'base64-private-key',
        preparedTx: { preparedTransaction: 'abc', preparedTransactionHash: 'def' },
      });

      expect(result).toBe(expectedUpdateId);
      expect(signAndSubmitSpy).toHaveBeenCalledWith(
        'party-id-123',
        'base64-private-key',
        { preparedTransaction: 'abc', preparedTransactionHash: 'def' },
      );
    });

    it('throws when signAndSubmitTransaction returns no updateId', async () => {
      const signAndSubmitSpy = jest.spyOn(
        starknetUtils,
        'signAndSubmitTransaction',
      );
      signAndSubmitSpy.mockResolvedValue({});

      const rpc = new MockExecuteTxnRpc({ showInvalidAccountAlert: true });

      await expect(
        rpc.sendTransaction({
          address: 'party-id-123',
          privateKey: 'base64-private-key',
          preparedTx: { preparedTransaction: 'abc', preparedTransactionHash: 'def' },
        }),
      ).rejects.toThrow('Failed to execute transaction');
    });
  });

  describe('saveDataToState', () => {
    it('persists an invoke transaction to state', async () => {
      const addTransactionSpy = jest.spyOn(
        TransactionStateManager.prototype,
        'addTransaction',
      );
      addTransactionSpy.mockReturnThis();

      const rpc = new MockExecuteTxnRpc({ showInvalidAccountAlert: true });
      // Set up network on the rpc instance by accessing protected property
      (rpc as any).network = {
        chainId: constants.StarknetChainId.SN_MAIN,
        name: 'Canton Mainnet',
      };

      await rpc.saveDataToState({
        txnHashForExecute: 'txn-hash-456',
        address: 'party-id-123',
        command: { type: 'transfer', amount: '100' },
      });

      expect(addTransactionSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          txnHash: 'txn-hash-456',
          senderAddress: 'party-id-123',
          chainId: constants.StarknetChainId.SN_MAIN,
        }),
      );
    });
  });

  it('throws InvalidRequestParamsError when request parameter is not correct', async () => {
    await expect(
      executeTxn.execute({} as unknown as ExecuteTxnParams),
    ).rejects.toThrow(InvalidRequestParamsError);
  });
});

/* eslint-enable */
