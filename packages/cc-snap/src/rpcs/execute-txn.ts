import { type Json } from '@metamask/snaps-sdk';
import type { Call, constants } from 'starknet';
import { TransactionType } from 'starknet';
import type { Infer } from 'superstruct';
import { object, string, assign, optional, any, array } from 'superstruct';
import { v4 as uuidv4 } from 'uuid';

import { AccountStateManager } from '../state/account-state-manager';
import { TransactionRequestStateManager } from '../state/request-state-manager';
import { TokenStateManager } from '../state/token-state-manager';
import { TransactionStateManager } from '../state/transaction-state-manager';
import { FeeToken } from '../types/snapApi';
import type { ResourceBounds, TransactionRequest } from '../types/snapState';
import { generateExecuteTxnFlow } from '../ui/utils';
import {
  AddressStruct,
  BaseRequestStruct,
  UniversalDetailsStruct,
  CallsStruct,
  mapDeprecatedParams,
  createInteractiveConfirmDialog,
  callToTransactionReqCall,
  logger,
} from '../utils';
import { CAIRO_VERSION } from '../utils/constants';
import { UserRejectedOpError } from '../utils/exceptions';
import { isEnableRPCV8 } from '../utils/rpc-provider';
import {
  executeTxn as executeTxnUtil,
  getEstimatedFees,
} from '../utils/starknetUtils';
import {
  feeTokenToTransactionVersion,
  newDeployTransaction,
  newInvokeTransaction,
} from '../utils/transaction';
import type { AccountRpcControllerOptions } from './abstract/account-rpc-controller';
import { AccountRpcController } from './abstract/account-rpc-controller';

export const ExecuteTxnRequestStruct = assign(
  object({
    address: string(),
    command: any(),
    preparedTx: any(),
    // disclosedContracts: array(any()),
  }),
  BaseRequestStruct,
);

export const ExecuteTxnResponseStruct = object({
  // eslint-disable-next-line @typescript-eslint/naming-convention
  transaction_hash: string(),
});

export type ExecuteTxnParams = Infer<typeof ExecuteTxnRequestStruct> & Json;

export type ExecuteTxnResponse = Infer<typeof ExecuteTxnResponseStruct>;

export type ConfirmTransactionParams = {
  command: any;
  preparedTx: any;
  // disclosedContracts: any[];
  address: string;
  maxFee: string;
  resourceBounds: ResourceBounds;
  includeDeploy: boolean;
};

export type SendTransactionParams = {
  address: string;
  command: any;
  preparedTx: any;
  // disclosedContracts: any[];
};

export type SaveDataToStateParams = {
  txnHashForExecute: string;
  address: string;
  command: any;
};

/**
 * The RPC handler to execute a transaction.
 */
export class ExecuteTxnRpc extends AccountRpcController<
  ExecuteTxnParams,
  ExecuteTxnResponse
> {
  protected txnStateManager: TransactionStateManager;

  protected reqStateManager: TransactionRequestStateManager;

  protected accStateManager: AccountStateManager;

  protected tokenStateManager: TokenStateManager;

  protected requestStruct = ExecuteTxnRequestStruct;

  protected responseStruct = ExecuteTxnResponseStruct;

  constructor(options?: AccountRpcControllerOptions) {
    super(options);
    this.txnStateManager = new TransactionStateManager();
    this.reqStateManager = new TransactionRequestStateManager();
    this.accStateManager = new AccountStateManager();
    this.tokenStateManager = new TokenStateManager();
  }

  /**
   * Execute the transaction request handler.
   *
   * @param params - The parameters of the request.
   * @param params.address - The address of the signer.
   * @param params.calls - The invoke calls to execute
   * @param [params.abis] - The abis associated to invocations.
   * @param [params.details] - Optional, the UniversalDetails of the transactions to be signed. Reference: https://starknetjs.com/docs/API/interfaces/types.UniversalDetails
   * @returns A Promise that resolve the ExecuteTxnResponse object.
   */
  async execute(params: ExecuteTxnParams): Promise<ExecuteTxnResponse> {
    console.log('ExecuteTxnRpc execute() called with params:', params);
    return super.execute(params);
  }

  protected async handleRequest(
    params: ExecuteTxnParams,
  ): Promise<ExecuteTxnResponse> {
    console.log('ExecuteTxnRpc handleRequest() called with params:', params);
    const { address, command, preparedTx, /* disclosedContracts */ } = params;

    const txnHashForExecute = await this.sendTransaction({
      address,
      command,
      preparedTx,
      // disclosedContracts,
    });

    console.log('Transaction hash for execute:', txnHashForExecute);

    await this.saveDataToState({
      txnHashForExecute,
      address,
      command: command,
    });

    console.log('Data saved...');

    return {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      transaction_hash: txnHashForExecute,
    };
  }

  protected async confirmTransaction({
    command,
    address,
    maxFee,
    resourceBounds,
    includeDeploy,
  }: ConfirmTransactionParams): Promise<TransactionRequest> {
    const requestId = uuidv4();
    const { chainId, name: networkName } = this.network;
    const { hdIndex: addressIndex } = this.account;

    // const formattedCalls = await Promise.all(
    //   calls.map(async (call) =>
    //     callToTransactionReqCall(
    //       call,
    //       chainId,
    //       address,
    //       this.tokenStateManager,
    //     ),
    //   ),
    // );

    const request: TransactionRequest = {
      chainId,
      networkName,
      id: requestId,
      interfaceId: '',
      type: TransactionType.INVOKE,
      signer: address,
      addressIndex,
      maxFee,
      calls: [command],
      selectedFeeToken: FeeToken.STRK,
      includeDeploy,
    };

    const interfaceId = await generateExecuteTxnFlow(request);

    request.interfaceId = interfaceId;

    await this.reqStateManager.upsertTransactionRequest(request);

    try {
      if (!(await createInteractiveConfirmDialog(interfaceId))) {
        throw new UserRejectedOpError() as unknown as Error;
      }

      // Retrieve the updated transaction request,
      // the transaction request may have been updated during the confirmation process.
      const updatedRequest = await this.reqStateManager.getTransactionRequest({
        requestId,
      });

      if (!updatedRequest) {
        throw new Error('Failed to retrieve the updated transaction request');
      }

      return updatedRequest;
    } finally {
      // Remove the transaction request from the state without throwing an error
      await this.removeTransactionRequestSafe(requestId);
    }
  }

  protected async removeTransactionRequestSafe(requestId: string) {
    try {
      await this.reqStateManager.removeTransactionRequest(requestId);
    } catch (error) {
      logger.error('Failed to remove transaction request', error);
    }
  }

  protected async sendTransaction({
    address,
    command,
    preparedTx,
    // disclosedContracts,
  }: SendTransactionParams): Promise<string> {
    console.log('ExecuteTxnRpc sendTransaction()');
    const { privateKey } = this.account;
    try {
      const executeTxnResp = await executeTxnUtil(
        this.network,
        address,
        privateKey,
        command,
        preparedTx,
        // disclosedContracts
      );

      if (!executeTxnResp?.updateId) {
        throw new Error('Failed to execute transaction');
      }

      return executeTxnResp.updateId;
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

    console.log('ExecuteTxnRpc saveDataToState()');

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
