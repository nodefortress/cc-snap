import { Config } from '../../config';

export abstract class WalletApi {
  /**
   * Get the party information.
   *
   * @param [partyId] - The party ID/
   * @param nonce
   * @returns A promise that resolves with the party information.
   */
  static async getParty(partyId: string, nonce): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/party/${partyId}`, {
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
    });
    const body = await req.json();

    return body;
  }

  /**
   * Determines whether the account is deployed.
   *
   * @param [partyId] - The party ID to check.
   * @param nonce
   * @returns A promise that resolves true if the account is deployed, false otherwise.
   */
  static async isDeployed(partyId: string, nonce): Promise<boolean> {
    const req = await fetch(`${Config.walletApiBase}/party/${partyId}`, {
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
    });
    const body = await req.json();


    if (body.isDeployed === true && body.transferPreapproved === true) {
      return true;
    }

    return false;
  }

  /**
   * Ask the participant to prepare the account deployment transaction.
   *
   * @param [publicKey] - The account public key.
   * @param inviteCode
   * @param nonce
   * @returns A promise that resolves when the preparation is done.
   */
  static async prepareParty(
    publicKey: string,
    inviteCode: string,
    nonce,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/party/prepare`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
      body: JSON.stringify({ publicKey, inviteCode }),
    });

    const body = await req.json();

    if (!req.ok) {
      throw new Error(body.code ?? body.error ?? 'prepareParty failed');
    }

    return body;
  }

  /**
   * Ask the participant to allocate using the prepared party.
   *
   * @param [signedHash] - The signed hash.
   * @param [preparedParty] - The prepared party response previously returned by the participant.
   * @param inviteCode
   * @returns A promise that resolves when the preparation is done.
   */
  static async allocateParty(
    signedHash: string,
    preparedParty,
    inviteCode: string,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/party/allocate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ signedHash, preparedParty, inviteCode }),
    });

    const body = await req.json();

    if (!req.ok) {
      throw new Error(body.code ?? body.error ?? 'allocateParty failed');
    }

    return body;
  }

  /**
   * Prepare preapproval command.
   *
   * @param [partyId] - The party ID.
   * @param nonce
   * @returns A promise that resolves when the preparation is done.
   */
  static async preapproveTransfers(partyId: string, nonce): Promise<any> {
    const req = await fetch(
      `${Config.walletApiBase}/party/preapprove-transfers`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-nonce-timestamp': nonce.timestamp,
          'x-nonce-signature': nonce.signature,
          'x-nonce-public-key': nonce.publicKey,
        },
        body: JSON.stringify({ partyId }),
      },
    );

    const body = await req.json();

    return body;
  }

  /**
   * Prepare merge delegation command.
   *
   * @param [partyId] - The party ID.
   * @param nonce
   * @returns A promise that resolves when the preparation is done.
   */
  static async createMergeDelegation(partyId: string, nonce): Promise<any> {
    const req = await fetch(
      `${Config.walletApiBase}/party/create-merge-delegation`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-nonce-timestamp': nonce.timestamp,
          'x-nonce-signature': nonce.signature,
          'x-nonce-public-key': nonce.publicKey,
        },
        body: JSON.stringify({ partyId }),
      },
    );

    const body = await req.json();

    return body;
  }

  /**
   * Submit a transaction.
   *
   * @param [partyId] - The party ID.
   * @param [publicKey] - The account public key.
   * @param [preparedTx] - The prepared transaction response previously returned by the participant.
   * @param [signedHash] - The signed hash of the prepared transaction..
   * @returns A promise that resolves when the preparation is done.
   */
  static async submitTransaction(
    partyId: string,
    publicKey: string,
    preparedTx: string,
    signedHash: string,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/transaction/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ partyId, publicKey, preparedTx, signedHash }),
    });

    const body = await req.json();

    return body;
  }

  /**
   * Get CIP-56 token balance.
   *
   * @param [partyId] - The party ID.
   * @param [instrumentAdmin] - The instrument admin party ID.
   * @param instrumentadmin
   * @param [network] - The network.
   * @param nonce
   * @returns A promise that resolves with the token balance.
   */
  static async getBalance(
    partyId: string,
    instrumentadmin,
    network,
    nonce,
  ): Promise<any> {
    const req = await fetch(
      `${Config.walletApiBase}/token/balance/${instrumentadmin}/${partyId}`,
      {
        headers: {
          'Content-Type': 'application/json',
          'x-nonce-timestamp': nonce.timestamp,
          'x-nonce-signature': nonce.signature,
          'x-nonce-public-key': nonce.publicKey,
        },
      },
    );

    const body = await req.json();

    return body;
  }

  /**
   * Get all CIP-56 token balances.
   *
   * @param [partyId] - The party ID.
   * @param [network] - The network.
   * @param nonce
   * @returns A promise that resolves with the token balance.
   */
  static async getAllBalances(partyId: string, network, nonce): Promise<any> {
    const req = await fetch(
      `${Config.walletApiBase}/token/balances/${partyId}`,
      {
        headers: {
          'Content-Type': 'application/json',
          'x-nonce-timestamp': nonce.timestamp,
          'x-nonce-signature': nonce.signature,
          'x-nonce-public-key': nonce.publicKey,
        },
      },
    );

    const body = await req.json();

    return body;
  }

  /**
   * Get traffic estimate.
   *
   * @param [partyId] - The party ID.
   * @param [invocations] - The invocations.
   * @param [details] - Details.
   * @returns A promise that resolves with the token balance.
   */
  static async getTrafficEstimate(
    partyId: string,
    invocations,
    details,
  ): Promise<any> {
    const req = await fetch(
      `${Config.walletApiBase}/transaction/estimate-traffic`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ partyId, invocations, details }),
      },
    );

    const body = await req.json();

    return body;
  }

  /**
   * Create transfer command.
   *
   * @param [partyId] - The party ID.
   * @param [recipient] - The recipient.
   * @param [amount] - The amount.
   * @param [memo] - The memo.
   * @param instrumentAdmin
   * @param instrumentId
   * @param nonce
   * @returns A promise that resolves with the token balance.
   */
  static async createTransfer(
    partyId: string,
    recipient: string,
    amount: string,
    memo: string,
    instrumentAdmin: string,
    instrumentId: string,
    nonce,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/token/create-transfer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
      body: JSON.stringify({
        partyId,
        recipient,
        amount,
        memo,
        instrumentAdmin,
        instrumentId,
      }),
    });

    const body = await req.json();

    return body;
  }

  /**
   * Get CIP-56 offers.
   *
   * @param [partyId] - The party ID.
   * @param nonce
   * @returns A promise that resolves with the token balance.
   */
  static async getOffers(partyId: string, nonce): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/token/offers/${partyId}`, {
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
    });

    const body = await req.json();

    return body;
  }
}
