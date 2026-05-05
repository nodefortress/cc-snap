import { Config } from '../../config';

async function parseJsonResponse(req: Response, fallbackMessage: string) {
  const body = await req.json();

  if (!req.ok) {
    throw new Error(body.code ?? body.error ?? fallbackMessage);
  }

  return body;
}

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

    return parseJsonResponse(req, 'preapproveTransfers failed');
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

    return parseJsonResponse(req, 'createMergeDelegation failed');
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

    return parseJsonResponse(req, 'submitTransaction failed');
  }

  static async prepareExecute(
    partyId: string,
    params: Record<string, unknown>,
    nonce,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/cip103/prepare-execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
      // Spread params first so that the snap-controlled `partyId` always wins
      // over any value the dApp may have placed in `params`. This is
      // defense-in-depth: wallet-api also re-validates partyId via checkNonce
      // against the public-key fingerprint in the headers.
      body: JSON.stringify({
        ...params,
        partyId,
      }),
    });

    return parseJsonResponse(req, 'prepareExecute failed');
  }

  static async executeSubmission(
    partyId: string,
    params: Record<string, unknown>,
    nonce,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/cip103/execute-submission`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
      body: JSON.stringify({
        ...params,
        partyId,
      }),
    });

    return parseJsonResponse(req, 'executeSubmission failed');
  }

  static async ledgerApi(
    partyId: string,
    params: Record<string, unknown>,
    nonce,
  ): Promise<any> {
    const req = await fetch(`${Config.walletApiBase}/cip103/ledger-api`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-nonce-timestamp': nonce.timestamp,
        'x-nonce-signature': nonce.signature,
        'x-nonce-public-key': nonce.publicKey,
      },
      body: JSON.stringify({
        ...params,
        partyId,
      }),
    });

    return parseJsonResponse(req, 'ledgerApi failed');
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
  /**
   * Fetch the native (Amulet) token metadata for the network that wallet-api
   * is pointing at. Per-environment (devnet/testnet/mainnet) the
   * `instrumentAdmin` differs, so the snap must NOT hardcode it.
   *
   * Public endpoint — no nonce required.
   *
   * @returns A promise resolving to `{ id, name, symbol, decimals,
   * instrumentAdmin, isNative: true }`.
   */
  static async getNativeToken(): Promise<{
    id: string;
    name: string;
    symbol: string;
    decimals: number;
    instrumentAdmin: string;
    isNative: true;
  }> {
    const req = await fetch(`${Config.walletApiBase}/token/native`, {
      headers: { 'Content-Type': 'application/json' },
    });
    if (!req.ok) {
      throw new Error(
        `wallet-api /token/native failed: ${req.status} ${req.statusText}`,
      );
    }
    return await req.json();
  }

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

    return parseJsonResponse(req, 'getBalance failed');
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

    return parseJsonResponse(req, 'getAllBalances failed');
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

    return parseJsonResponse(req, 'getTrafficEstimate failed');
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

    return parseJsonResponse(req, 'createTransfer failed');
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

    return parseJsonResponse(req, 'getOffers failed');
  }
}
