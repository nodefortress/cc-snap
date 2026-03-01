import {
  decodeTopologyTransaction,
  decodePreparedTransaction,
  computeSha256CantonHash,
  computeMultiHashForTopology,
  hashPreparedTransaction,
} from '@canton-network/core-tx-visualizer';
import { heading, panel, DialogType } from '@metamask/snaps-sdk';
import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

import type {
  ApiParamsWithKeyDeriver,
  CreateAccountRequestParams,
} from './types/snapApi';
import type { AccContract } from './types/snapState';
import { signTransactionHash, getNonce } from './utils/keyPair';
import { logger } from './utils/logger';
import { toJson } from './utils/serializer';
import {
  getNetworkFromChainId,
  getValidNumber,
  upsertAccount,
  getSendTxnText,
} from './utils/snapUtils';
import { getKeysFromAddressIndex } from './utils/starknetUtils';
import { WalletApi } from './wallet/account/walletApi';

/**
 *
 * @param preparedTransactions
 */
async function computeTopologyTxHash(preparedTransactions) {
  let normalized = [];
  if (typeof preparedTransactions[0] === 'string') {
    normalized = preparedTransactions.map((tx) => Buffer.from(tx, 'base64'));
  } else {
    normalized = preparedTransactions;
  }
  const rawHashes = await Promise.all(
    normalized.map(async (tx) => computeSha256CantonHash(11, tx)),
  );
  const combinedHashes = await computeMultiHashForTopology(rawHashes);
  const computedHash = await computeSha256CantonHash(55, combinedHashes);
  return Buffer.from(computedHash).toString('base64');
}

/**
 *
 * @param partyId
 * @param publicKey
 * @param privateKey
 * @param network
 */
async function preapproveTransfers(
  partyId: string,
  publicKey: string,
  privateKey: string,
  network: any,
) {
  console.log('preapproveTransfers() preapproving transfers', partyId);

  const nonce = getNonce(publicKey, privateKey);

  const preparedPreapproveCommand = await WalletApi.preapproveTransfers(
    partyId,
    nonce,
  );

  console.log(
    'preapproveTransfers() preparedPreapproveCommand',
    preparedPreapproveCommand,
  );

  const recomputedHash = await hashPreparedTransaction(
    preparedPreapproveCommand.preparedTransaction,
    'base64',
  );

  if (recomputedHash === preparedPreapproveCommand.preparedTransactionHash) {
    console.log('Recomputed hash matches prepared hash');
  } else {
    throw new Error('Recomputed hash does not match prepared hash');
  }

  const decodedTx = decodePreparedTransaction(
    preparedPreapproveCommand.preparedTransaction,
  );

  console.log('preapproveTransfers() decodedTx', decodedTx);

  const dialogComponents = getSendTxnText(partyId, network, '', decodedTx);

  const response = await snap.request({
    method: 'snap_dialog',
    params: {
      type: DialogType.Confirmation,
      content: panel([
        heading('Do you want to sign this transaction ?'),
        ...dialogComponents,
      ]),
    },
  });

  console.log('response', response);

  if (response) {
    const signedPreapproveHash = signTransactionHash(
      preparedPreapproveCommand.preparedTransactionHash,
      privateKey,
    );

    const preapproveResp = await WalletApi.submitTransaction(
      partyId,
      publicKey,
      preparedPreapproveCommand,
      signedPreapproveHash,
    );

    return preapproveResp;
  }
  throw new Error('User rejected the transaction');
}

/**
 *
 * @param partyId
 * @param publicKey
 * @param privateKey
 * @param network
 */
async function createMergeDelegation(
  partyId: string,
  publicKey: string,
  privateKey: string,
  network: any,
) {
  console.log('createMergeDelegation() preapproving transfers', partyId);

  const nonce = getNonce(publicKey, privateKey);

  const preparedDelegationCommand = await WalletApi.createMergeDelegation(
    partyId,
    nonce,
  );

  console.log(
    'createMergeDelegation() preparedDelegationCommand',
    preparedDelegationCommand,
  );

  const recomputedHash = await hashPreparedTransaction(
    preparedDelegationCommand.preparedTransaction,
    'base64',
  );

  if (recomputedHash === preparedDelegationCommand.preparedTransactionHash) {
    console.log('Recomputed hash matches prepared hash');
  } else {
    throw new Error('Recomputed hash does not match prepared hash');
  }

  const decodedTx = decodePreparedTransaction(
    preparedDelegationCommand.preparedTransaction,
  );

  console.log('createMergeDelegation() decodedTx', decodedTx);

  const dialogComponents = getSendTxnText(partyId, network, '', decodedTx);

  const response = await snap.request({
    method: 'snap_dialog',
    params: {
      type: DialogType.Confirmation,
      content: panel([
        heading('Do you want to sign this transaction ?'),
        ...dialogComponents,
      ]),
    },
  });

  console.log('response', response);

  if (response) {
    const signedMergeDelegationHash = signTransactionHash(
      preparedDelegationCommand.preparedTransactionHash,
      privateKey,
    );

    const response = await WalletApi.submitTransaction(
      partyId,
      publicKey,
      preparedDelegationCommand,
      signedMergeDelegationHash,
    );

    console.log('createMergeDelegation() response', response);

    return response;
  }
  throw new Error('User rejected the transaction');
}

/**
 * Create an starknet account.
 *
 * @param params - The ApiParams of the request.
 * @param silentMode - The flag to disable the confirmation dialog from snap.
 * @param waitMode - The flag to enable an determination by doing an recursive fetch to check if the deploy account status is on L2 or not. The wait mode is only useful when it compose with other txn together, it can make sure the deploy txn execute complete, avoiding the latter txn failed.
 */
export async function createAccount(
  params: ApiParamsWithKeyDeriver,
  silentMode = false,
  waitMode = false,
) {
  console.log('createAccount()');
  console.log('createAccount() params', params);
  console.log(silentMode, waitMode);
  try {
    const { state, wallet, saveMutex, keyDeriver, requestParams } = params;
    const requestParamsObj = requestParams as CreateAccountRequestParams;
    console.log('requestParamsObj', JSON.stringify(requestParamsObj));
    const addressIndex = getValidNumber(requestParamsObj.addressIndex, -1, 0);
    console.log('addressIndex', addressIndex);
    const network = getNetworkFromChainId(state, requestParamsObj.chainId);
    console.log('network', network);
    const deploy = Boolean(requestParamsObj.deploy);
    console.log('deploy', deploy);
    const { inviteCode } = requestParamsObj;
    console.log('inviteCode', inviteCode);

    const account = await getKeysFromAddressIndex(
      keyDeriver,
      network.chainId,
      state,
      addressIndex,
    );

    const keypair = nacl.sign.keyPair.fromSeed(account.privateKey);

    const publicKey = naclUtil.encodeBase64(keypair.publicKey);
    const privateKey = naclUtil.encodeBase64(keypair.secretKey);

    console.log('createAccount() publicKey', publicKey);

    console.log('createAccount() silentMode', silentMode);

    const getPartyNonce = getNonce(publicKey, privateKey);

    const party = await WalletApi.getParty(
      requestParams.partyId,
      getPartyNonce,
    );

    if (!party.isDeployed) {
      const preparePartyNonce = getNonce(publicKey, privateKey);
      const preparedParty = await WalletApi.prepareParty(
        publicKey,
        inviteCode,
        preparePartyNonce,
      );

      console.log('createAccount() preparedParty', preparedParty);

      const recomputedHash = await computeTopologyTxHash(
        preparedParty.topologyTransactions,
      );

      if (recomputedHash === preparedParty.multiHash) {
        console.log('Recomputed hash matches prepared hash');
      } else {
        throw new Error('Recomputed hash does not match prepared hash');
      }

      const decodedTx = decodeTopologyTransaction(
        preparedParty.topologyTransactions[0],
      );

      console.log('createAccount() decodedTx', decodedTx);

      const dialogComponents = getSendTxnText(
        requestParams.partyId,
        network,
        '',
        decodedTx,
      );

      const response = await snap.request({
        method: 'snap_dialog',
        params: {
          type: DialogType.Confirmation,
          content: panel([
            heading('Do you want to sign this transaction ?'),
            ...dialogComponents,
          ]),
        },
      });

      console.log('response', response);

      if (response) {
        const signedHash = signTransactionHash(
          preparedParty.multiHash,
          privateKey,
        );

        const deployResp = await WalletApi.allocateParty(
          signedHash,
          preparedParty,
          inviteCode,
        );

        console.log('createAccount() deployResp', deployResp);

        logger.log(`createAccount:\ndeployResp: ${toJson(deployResp)}`);
      } else {
        throw new Error('User rejected the transaction');
      }
    }

    let { transferPreapproved } = party;
    let preapproveResp;
    let updatedParty;
    let response = {
      updateId: '',
    };

    while (!transferPreapproved) {
      preapproveResp = await preapproveTransfers(
        requestParams.partyId,
        publicKey,
        privateKey,
        network,
      );

      await new Promise((resolve) => setTimeout(resolve, 5e3)); // just wait for 5 seconds

      const nonce = getNonce(publicKey, privateKey);

      updatedParty = await WalletApi.getParty(requestParams.partyId, nonce);

      response = preapproveResp;

      transferPreapproved = updatedParty.transferPreapproved;
    }

    let { mergeDelegationCreated } = party;
    let mergeDelegationResponse;

    while (!mergeDelegationCreated) {
      mergeDelegationResponse = await createMergeDelegation(
        requestParams.partyId,
        publicKey,
        privateKey,
        network,
      );
      response = mergeDelegationResponse;

      const nonce = getNonce(publicKey, privateKey);
      updatedParty = await WalletApi.getParty(requestParams.partyId, nonce);

      mergeDelegationCreated = updatedParty.mergeDelegationCreated;
    }

    if (transferPreapproved && mergeDelegationCreated) {
      const userAccount: AccContract = {
        addressSalt: publicKey,
        publicKey,
        address: requestParams.partyId,
        addressIndex: account.addressIndex,
        derivationPath: account.derivationPath,
        deployTxnHash: preapproveResp.updateId,
        chainId: network.chainId,
        upgradeRequired: false,
        deployRequired: false,
        isDeployed: true,
      };

      await upsertAccount(userAccount, wallet, saveMutex);
    }

    return response;
  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}
