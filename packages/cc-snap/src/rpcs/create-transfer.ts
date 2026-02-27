import type { Json } from '@metamask/snaps-sdk';
import type { Infer } from 'superstruct';
import {
  object,
  string,
  assign,
  boolean,
  optional,
  enums,
  any,
} from 'superstruct';

import { AccountRpcController } from './abstract/account-rpc-controller';

import { getNonce } from '../utils/keyPair';

import { WalletApi } from '../wallet/account/walletApi';

export const CreateTransferRequestStruct = object({
  recipient: string(),
  amount: string(),
  memo: optional(string()),
  chainId: string(),
  address: string(),
  instrumentAdmin: string(),
  instrumentId: string(),
});

export const CreateTransferResponseStruct = object({
  command: any(),
  preparedTx: any(),
  disclosedContracts: any(),
});

export type CreateTransferParams = Infer<typeof CreateTransferRequestStruct> &
  Json;

export type CreateTransferResponse = Infer<typeof CreateTransferResponseStruct>;

/**
 * The RPC handler to estimate fee of a transaction.
 */
export class CreateTransferRpc extends AccountRpcController<
  CreateTransferParams,
  CreateTransferResponse
> {
  protected requestStruct = CreateTransferRequestStruct;

  protected responseStruct = CreateTransferResponseStruct;

  /**
   * Execute the bulk estimate transaction fee request handler.
   *
   * @param params - The parameters of the request.
   * @param params.address - The account address.
   * @param params.recipient - The recipient
   * @param params.amount - The amount to transfer.
   * @param params.memo - The memo for the transfer.
   * @param params.chainId - The chain id of the network.
   * @param params.instrumentAdmin - The instrument admin.
   * @param params.instrumentId - The instrument id.
   * @returns A promise that resolves to a CreateTransferResponse object.
   */
  async execute(params: CreateTransferParams): Promise<CreateTransferResponse> {
    console.log('CreateTransferRpc execute called with params:', params);
    return super.execute(params);
  }

  protected async handleRequest(
    params: CreateTransferParams,
  ): Promise<CreateTransferResponse> {
    console.log('CreateTransferRpc handleRequest called with params:', params);

    const { address, recipient, amount, memo, instrumentAdmin, instrumentId } =
      params;

    const nonce = getNonce(this.account.publicKey, this.account.privateKey);

    const transfer = await WalletApi.createTransfer(
      address,
      recipient,
      amount,
      memo || '',
      instrumentAdmin,
      instrumentId,
      nonce,
    );

    console.log('CreateTransferRpc handleRequest returning transfer...');

    return transfer;
  }
}

export const createTransfer = new CreateTransferRpc({
  showInvalidAccountAlert: false,
});
