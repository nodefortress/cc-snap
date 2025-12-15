import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

import type {
  ApiParamsWithKeyDeriver,
  CreateAccountRequestParams,
} from './types/snapApi';
import type { AccContract } from './types/snapState';
import { logger } from './utils/logger';
import { toJson } from './utils/serializer';
import {
  getNetworkFromChainId,
  getValidNumber,
  upsertAccount,
} from './utils/snapUtils';
import {
  getKeysFromAddressIndex,
} from './utils/starknetUtils';
import { WalletApi } from './wallet/account/walletApi';
import { signTransactionHash, getNonce } from './utils/keyPair';

async function preapproveTransfers(partyId: string, publicKey: string, privateKey: string) {
  console.log('createAccount() preapproving transfers', partyId);

  const nonce = getNonce(publicKey, privateKey);

  const preparedPreapproveCommand = await WalletApi.preapproveTransfers(partyId, nonce);

  console.log('createAccount() preparedPreapproveCommand', preparedPreapproveCommand);

  const signedPreapproveHash = signTransactionHash(
    preparedPreapproveCommand.preparedTransactionHash,
    privateKey
  );

  const preapproveResp = await WalletApi.submitTransaction(
    partyId,
    publicKey,
    preparedPreapproveCommand,
    signedPreapproveHash
  );

  return preapproveResp;
}

async function createMergeDelegation(partyId: string, publicKey: string, privateKey: string) {
  console.log('createMergeDelegation() preapproving transfers', partyId);

  const nonce = getNonce(publicKey, privateKey);

  const preparedDelegationCommand = await WalletApi.createMergeDelegation(partyId, nonce);

  console.log('createMergeDelegation() preparedDelegationCommand', preparedDelegationCommand);

  const signedMergeDelegationHash = signTransactionHash(
    preparedDelegationCommand.preparedTransactionHash,
    privateKey
  );

  const response = await WalletApi.submitTransaction(
    partyId,
    publicKey,
    preparedDelegationCommand,
    signedMergeDelegationHash
  );

  console.log('createMergeDelegation() response', response);

  return response;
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
    const inviteCode = requestParamsObj.inviteCode;
    console.log('inviteCode', inviteCode);

    const account = await getKeysFromAddressIndex(
      keyDeriver,
      network.chainId,
      state,
      addressIndex,
    );

    console.log('createAccount() account', account);

    const keypair = nacl.sign.keyPair.fromSeed(account.privateKey);

    console.log('createAccount() keypair', keypair);

    const publicKey = naclUtil.encodeBase64(keypair.publicKey);
    const privateKey = naclUtil.encodeBase64(keypair.secretKey);

    console.log('createAccount() publicKey', publicKey);

    console.log('createAccount() silentMode', silentMode);

    const getPartyNonce = getNonce(publicKey, privateKey);

    const party = await WalletApi.getParty(requestParams.partyId, getPartyNonce);

    if (!party.isDeployed) {
      const preparePartyNonce = getNonce(publicKey, privateKey);
      const preparedParty = await WalletApi.prepareParty(publicKey, inviteCode, preparePartyNonce);

      console.log('createAccount() preparedParty', preparedParty);

      const signedHash = signTransactionHash(preparedParty.multiHash, privateKey);
      
      const deployResp = await WalletApi.allocateParty(
        signedHash,
        preparedParty,
        inviteCode
      )

      console.log('createAccount() deployResp', deployResp);

      logger.log(`createAccount:\ndeployResp: ${toJson(deployResp)}`);
    }

    let transferPreapproved = party.transferPreapproved;
    let preapproveResp;
    let updatedParty;
    let response = {
      updateId: '',
    }

    while (!transferPreapproved) {
      preapproveResp = await preapproveTransfers(requestParams.partyId, publicKey, privateKey);

      await new Promise((resolve) => setTimeout(resolve, 5e3)); // just wait for 5 seconds

      const nonce = getNonce(publicKey, privateKey);

      updatedParty = await WalletApi.getParty(requestParams.partyId, nonce);

      response = preapproveResp;

      transferPreapproved = updatedParty.transferPreapproved;
    }

    let mergeDelegationCreated = party.mergeDelegationCreated;
    let mergeDelegationResponse;

    while (!mergeDelegationCreated) {
      mergeDelegationResponse = await createMergeDelegation(requestParams.partyId, publicKey, privateKey);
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
        isDeployed: true
      };

      await upsertAccount(userAccount, wallet, saveMutex);
    }

    return response;

  } catch (error) {
    logger.error(`Problem found:`, error);
    throw error;
  }
}
