import type { Json } from '@metamask/snaps-sdk';
import type { Infer } from 'superstruct';
import { object, string, assign, boolean, optional, enums } from 'superstruct';

import { FeeTokenUnit } from '../types/snapApi';
import {
  AddressStruct,
  BaseRequestStruct,
  UniversalDetailsStruct,
  InvocationsStruct,
} from '../utils';
import { getEstimatedFees } from '../utils/starknetUtils';
import { AccountRpcController } from './abstract/account-rpc-controller';

import { WalletApi } from '../wallet/account/walletApi';

export const EstimateFeeRequestStruct = assign(
  object({
    address: string(),
    invocations: InvocationsStruct,
    details: optional(UniversalDetailsStruct),
  }),
  BaseRequestStruct,
);

export const EstimateFeeResponseStruct = object({
  fee: string(),
});

export type EstimateFeeParams = Infer<typeof EstimateFeeRequestStruct> & Json;

export type EstimateFeeResponse = Infer<typeof EstimateFeeResponseStruct>;

/**
 * The RPC handler to estimate fee of a transaction.
 */
export class EstimateFeeRpc extends AccountRpcController<
  EstimateFeeParams,
  EstimateFeeResponse
> {
  protected requestStruct = EstimateFeeRequestStruct;

  protected responseStruct = EstimateFeeResponseStruct;

  /**
   * Execute the bulk estimate transaction fee request handler.
   *
   * @param params - The parameters of the request.
   * @param params.address - The account address.
   * @param params.invocations - The invocations to estimate fee. Reference: https://starknetjs.com/docs/API/namespaces/types#invocations
   * @param params.details - The universal details associated to the invocations. Reference: https://starknetjs.com/docs/API/interfaces/types.EstimateFeeDetails
   * @param params.chainId - The chain id of the network.
   * @returns A promise that resolves to a EstimateFeeResponse object.
   */
  async execute(params: EstimateFeeParams): Promise<EstimateFeeResponse> {
    console.log('EstimateFeeRpc execute called with params:', params);
    return super.execute(params);
  }

  protected async handleRequest(
    params: EstimateFeeParams,
  ): Promise<EstimateFeeResponse> {
    console.log('EstimateFeeRpc handleRequest called with params:', params);
    
    const { address, invocations, details } = params;

    const estimate = await WalletApi.getTrafficEstimate(
      address,
      invocations,
      details,
    );

    console.log('handleRequest returning estimate...');

    return {
      fee: estimate.trafficCostEstimate,
    };
  }
}

export const estimateFee = new EstimateFeeRpc({
  showInvalidAccountAlert: false,
});
