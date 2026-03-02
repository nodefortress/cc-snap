import { type Json } from '@metamask/snaps-sdk';
import { heading, panel, DialogType } from '@metamask/snaps-sdk';
import type { Infer } from 'superstruct';
import { object, string, assign, any } from 'superstruct';

import { TransactionStateManager } from '../state/transaction-state-manager';
import { BaseRequestStruct } from '../utils';
import { UserRejectedOpError } from '../utils/exceptions';
import { getSendTxnText } from '../utils/snapUtils';
import {
  verifyPreparedTransaction,
  decodePreparedTx,
  signAndSubmitTransaction,
} from '../utils/starknetUtils';
import { newInvokeTransaction } from '../utils/transaction';
import type { AccountRpcControllerOptions } from './abstract/account-rpc-controller';
import { AccountRpcController } from './abstract/account-rpc-controller';

declare const snap;

export const ExecuteTxnRequestStruct = assign(
  object({
    address: string(),
    command: any(),
    preparedTx: any(),
  }),
  BaseRequestStruct,
);

export const ExecuteTxnResponseStruct = object({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  transaction_hash: string(),
});

export type ExecuteTxnParams = Infer<typeof ExecuteTxnRequestStruct> & Json;

export type ExecuteTxnResponse = Infer<typeof ExecuteTxnResponseStruct>;

export type SendTransactionParams = {
  address: string;
  privateKey: string;
  preparedTx: any;
};

export type SaveDataToStateParams = {
  txnHashForExecute: string;
  address: string;
  command: any;
};

/**
 * The RPC handler to execute a transaction.
 *
 * Flow:
 *   1. Verify the prepared transaction hash integrity
 *   2. Show a confirmation dialog to the user with decoded transaction details
 *   3. If approved, sign and submit the transaction via the Wallet API
 *   4. Persist the transaction in local state
 */
export class ExecuteTxnRpc extends AccountRpcController<
  ExecuteTxnParams,
  ExecuteTxnResponse
> {
  protected txnStateManager: TransactionStateManager;

  protected requestStruct = ExecuteTxnRequestStruct;

  protected responseStruct = ExecuteTxnResponseStruct;

  constructor(options?: AccountRpcControllerOptions) {
    super(options);
    this.txnStateManager = new TransactionStateManager();
  }

  /**
   * Execute the transaction request handler.
   *
   * @param params - The parameters of the request.
   * @param params.address - The address of the signer.
   * @param params.command - The Canton command to execute.
   * @param params.preparedTx - The prepared transaction from the Wallet API.
   * @param params.chainId - The chain id of the network.
   * @returns A Promise that resolves to the ExecuteTxnResponse object.
   */
  async execute(params: ExecuteTxnParams): Promise<ExecuteTxnResponse> {
    return super.execute(params);
  }

  protected async handleRequest(
    params: ExecuteTxnParams,
  ): Promise<ExecuteTxnResponse> {
    const { address, command, preparedTx } = params;

    // Step 1: Verify the prepared transaction integrity
    await verifyPreparedTransaction(preparedTx);

    // Step 2: Decode for display and show confirmation dialog
    const decodedTx = decodePreparedTx(preparedTx);
    const dialogComponents = getSendTxnText(
      address,
      this.network,
      '',
      decodedTx,
    );

    const userApproved = await snap.request({
      method: 'snap_dialog',
      params: {
        type: DialogType.Confirmation,
        content: panel([
          heading('Do you want to sign this transaction?'),
          ...dialogComponents,
        ]),
      },
    });

    if (!userApproved) {
      throw new UserRejectedOpError() as unknown as Error;
    }

    // Step 3: Sign and submit
    const txnHashForExecute = await this.sendTransaction({
      address,
      privateKey: this.account.privateKey,
      preparedTx,
    });

    // Step 4: Persist to state
    await this.saveDataToState({
      txnHashForExecute,
      address,
      command,
    });

    return {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      transaction_hash: txnHashForExecute,
    };
  }

  protected async sendTransaction({
    address,
    privateKey,
    preparedTx,
  }: SendTransactionParams): Promise<string> {
    try {
      const resp = await signAndSubmitTransaction(
        address,
        privateKey,
        preparedTx,
      );

      if (!resp?.updateId) {
        throw new Error('Failed to execute transaction');
      }

      return resp.updateId;
    } catch (error) {
      throw new Error(
        `Failed to execute transaction: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`,
      );
    }
  }

  protected async saveDataToState({
    txnHashForExecute,
    address,
    command,
  }: SaveDataToStateParams) {
    const { chainId } = this.network;

    await this.txnStateManager.addTransaction(
      newInvokeTransaction({
        senderAddress: address,
        txnHash: txnHashForExecute,
        chainId,
        command,
      }),
    );
  }
}

export const executeTxn = new ExecuteTxnRpc({
  showInvalidAccountAlert: true,
});
