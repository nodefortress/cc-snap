import { signTransactionHash } from '../../utils/keyPair';
import { WalletApi } from '../../wallet/account/walletApi';
import { dialogService } from '../dialog-service';
import { Cip103InternalError } from '../errors';
import type {
  Cip103Handler,
  Cip103PrepareExecuteAndWaitResult,
  Cip103PrepareExecuteParams,
} from '../types';
import { prepareExecuteWithContext } from './prepareExecute';

export const prepareExecuteAndWaitHandler: Cip103Handler<
  Cip103PrepareExecuteParams
> = async (request, context) => {
  const result = await prepareExecuteWithContext(request, context);

  await dialogService.confirmSubmitTransaction({
    origin: context.origin,
    accountAddress: result.account.address,
    networkChainId: result.networkChainId,
    transaction: {
      preparedTx: result.prepared.preparedTx as any,
      commandId: result.prepared.commandId,
      commands: result.prepared.commands as any,
    },
  });

  if (!result.prepared.preparedTransactionHash) {
    throw new Cip103InternalError(
      'CIP-0103 prepareExecute did not return preparedTransactionHash',
      { origin: context.origin, partyId: result.partyId },
    );
  }

  const signedHash = signTransactionHash(
    result.prepared.preparedTransactionHash,
    result.privateKey,
  );
  const submission = await WalletApi.executeSubmission(
    result.partyId,
    {
      preparedTx: result.prepared.preparedTx,
      signedHash,
      commandId: result.prepared.commandId,
      synchronizerId: result.synchronizerId,
    },
    result.nonce,
  );

  // CIP-0103 / Splice OpenRPC: txChanged 'executed' shape requires
  //   tx.payload = { updateId: string, completionOffset: number }
  // Anything else (preparedTx, raw submission, debug) MUST NOT be in `payload`
  // because dApp SDKs validate against the OpenRPC schema and may reject
  // additional fields.
  const completionOffsetRaw = submission?.offset;
  const completionOffset =
    typeof completionOffsetRaw === 'number'
      ? completionOffsetRaw
      : Number(completionOffsetRaw ?? 0);

  return {
    tx: {
      status: 'executed',
      commandId: String(result.prepared.commandId ?? ''),
      payload: {
        updateId: String(submission?.updateId ?? ''),
        completionOffset: Number.isFinite(completionOffset)
          ? completionOffset
          : 0,
      },
    },
  } as Cip103PrepareExecuteAndWaitResult;
};
