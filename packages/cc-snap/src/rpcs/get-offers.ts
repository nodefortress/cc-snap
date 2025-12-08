import type { Json } from '@metamask/snaps-sdk';
import type { Infer } from 'superstruct';
import { object, string, assign, boolean, optional, enums, any, array } from 'superstruct';

import { AccountRpcController } from './abstract/account-rpc-controller';

import { getNonce } from '../utils/keyPair';

import { WalletApi } from '../wallet/account/walletApi';

export const GetOffersRequestStruct = object({
  chainId: string(),
  address: string(),
});

export const GetOffersResponseStruct = object({
  offers: array(any()),
});

export type GetOffersParams = Infer<typeof GetOffersRequestStruct> & Json;

export type GetOffersResponse = Infer<typeof GetOffersResponseStruct>;

/**
 * The RPC handler to estimate fee of a transaction.
 */
export class GetOffersRpc extends AccountRpcController<
  GetOffersParams,
  GetOffersResponse
> {
  protected requestStruct = GetOffersRequestStruct;

  protected responseStruct = GetOffersResponseStruct;

  /**
   * Execute the bulk estimate transaction fee request handler.
   *
   * @param params - The parameters of the request.
   * @param params.address - The account address.
   * @param params.chainId - The chain id of the network.

   * @returns A promise that resolves to a GetOffersResponse object.
   */
  async execute(params: GetOffersParams): Promise<GetOffersResponse> {
    console.log('GetOffersRpc execute called with params:', params);
    return super.execute(params);
  }

  protected async handleRequest(
    params: GetOffersParams,
  ): Promise<GetOffersResponse> {
    console.log('GetOffersRpc handleRequest called with params:', params);
    
    const { address } = params;

    const nonce = getNonce(
      this.account.publicKey,
      this.account.privateKey
    );

    const transfer = await WalletApi.getOffers(
      address,
      nonce
    );

    console.log('GetOffersRpc handleRequest returning transfer...');

    return transfer;
  }
}

export const getOffers = new GetOffersRpc({
  showInvalidAccountAlert: false,
});
