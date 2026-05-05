import type { Component, Json } from '@metamask/snaps-sdk';
import {
  DialogType,
  divider,
  heading,
  panel,
  row,
  text,
} from '@metamask/snaps-sdk';

import { getProvider } from '../utils/snap';
import { Cip103UserRejectedRequestError } from './errors';
import type { Cip103JsonObject, Cip103Scope } from './types';

export type Cip103ConsentBaseParams = {
  origin: string;
  networkChainId?: string;
  accountAddress?: string;
  accountAddresses?: string[];
  scopes?: Cip103Scope[];
};

export type Cip103ConnectConsentParams = Cip103ConsentBaseParams;

export type Cip103ScopeExpansionConsentParams = Cip103ConsentBaseParams & {
  currentScopes: Cip103Scope[];
  requestedScopes: Cip103Scope[];
};

export type Cip103DisconnectConsentParams = {
  origin: string;
};

export type Cip103SignMessageConsentParams = Cip103ConsentBaseParams & {
  accountAddress: string;
  message: Json;
};

export type Cip103SignTransactionConsentParams = Cip103ConsentBaseParams & {
  accountAddress: string;
  transaction: Cip103JsonObject;
};

export type Cip103ProposeTransactionConsentParams =
  Cip103SignTransactionConsentParams;

export type Cip103SubmitTransactionConsentParams =
  Cip103SignTransactionConsentParams;

/**
 * Renders CIP-0103 user-consent dialogs and maps user rejection to a
 * deterministic CIP-0103 error.
 */
export class DialogService {
  /**
   * Requests user approval to establish a new session for a dApp origin.
   *
   * @param params - Dialog details.
   */
  async confirmConnect(params: Cip103ConnectConsentParams): Promise<void> {
    await this.#confirm({
      rejectMessage: 'User rejected the CIP-0103 connection request',
      rejectData: {
        origin: params.origin,
        scopes: params.scopes,
        networkChainId: params.networkChainId,
      },
      components: this.#buildSessionConsentComponents({
        intro:
          'Allow this dApp to connect to your wallet and create a CIP-0103 session?',
        origin: params.origin,
        networkChainId: params.networkChainId,
        accountAddress: params.accountAddress,
        accountAddresses: params.accountAddresses,
        scopes: params.scopes,
      }),
    });
  }

  /**
   * Requests user approval to expand an existing session's scopes.
   *
   * @param params - Dialog details.
   */
  async confirmScopeExpansion(
    params: Cip103ScopeExpansionConsentParams,
  ): Promise<void> {
    const newScopes = params.requestedScopes.filter(
      (scope) => !params.currentScopes.includes(scope),
    );

    await this.#confirm({
      rejectMessage: 'User rejected the CIP-0103 scope expansion request',
      rejectData: {
        origin: params.origin,
        currentScopes: params.currentScopes,
        requestedScopes: params.requestedScopes,
        networkChainId: params.networkChainId,
      },
      components: this.#buildSessionConsentComponents({
        intro:
          'This dApp is requesting additional permissions for its existing CIP-0103 session.',
        origin: params.origin,
        networkChainId: params.networkChainId,
        accountAddress: params.accountAddress,
        accountAddresses: params.accountAddresses,
        scopes: newScopes,
        extraRows: [
          this.#row('Current scopes', this.#formatList(params.currentScopes)),
          this.#row(
            'Requested scopes',
            this.#formatList(params.requestedScopes),
          ),
        ],
      }),
    });
  }

  /**
   * Requests user approval to disconnect a dApp session.
   *
   * @param params - Dialog details.
   */
  async confirmDisconnect(
    params: Cip103DisconnectConsentParams,
  ): Promise<void> {
    await this.#confirm({
      rejectMessage: 'User rejected the CIP-0103 disconnect request',
      rejectData: {
        origin: params.origin,
      },
      components: [
        heading('Disconnect dApp'),
        text('Do you want to disconnect this dApp from your wallet?'),
        divider(),
        this.#row('Origin', params.origin),
      ],
    });
  }

  /**
   * Requests user approval to sign an arbitrary message.
   *
   * @param params - Dialog details.
   */
  async confirmSignMessage(
    params: Cip103SignMessageConsentParams,
  ): Promise<void> {
    await this.#confirm({
      rejectMessage: 'User rejected the CIP-0103 message signing request',
      rejectData: {
        origin: params.origin,
        accountAddress: params.accountAddress,
        networkChainId: params.networkChainId,
      },
      components: [
        heading('Sign message'),
        text('Review the dApp and message details before approving.'),
        divider(),
        this.#row('Origin', params.origin),
        this.#row('Account', params.accountAddress),
        ...(params.networkChainId
          ? [this.#row('Network', params.networkChainId)]
          : []),
        divider(),
        text('Message'),
        text({
          value: this.#stringifyJson(params.message),
          markdown: false,
        }),
      ],
    });
  }

  /**
   * Requests user approval to sign a transaction payload.
   *
   * @param params - Dialog details.
   */
  async confirmSignTransaction(
    params: Cip103SignTransactionConsentParams,
  ): Promise<void> {
    await this.#confirmTransactionLike({
      title: 'Sign transaction',
      intro: 'Review the transaction details before approving.',
      rejectMessage: 'User rejected the CIP-0103 transaction signing request',
      origin: params.origin,
      accountAddress: params.accountAddress,
      networkChainId: params.networkChainId,
      payloadLabel: 'Transaction',
      payload: params.transaction,
    });
  }

  /**
   * Requests user approval to accept a proposed transaction.
   *
   * @param params - Dialog details.
   */
  async confirmProposeTransaction(
    params: Cip103ProposeTransactionConsentParams,
  ): Promise<void> {
    await this.#confirmTransactionLike({
      title: 'Propose transaction',
      intro: 'Review the proposed transaction before approving.',
      rejectMessage: 'User rejected the CIP-0103 transaction proposal request',
      origin: params.origin,
      accountAddress: params.accountAddress,
      networkChainId: params.networkChainId,
      payloadLabel: 'Proposal',
      payload: params.transaction,
    });
  }

  /**
   * Requests user approval to submit a prepared transaction.
   *
   * @param params - Dialog details.
   */
  async confirmSubmitTransaction(
    params: Cip103SubmitTransactionConsentParams,
  ): Promise<void> {
    await this.#confirmTransactionLike({
      title: 'Submit transaction',
      intro: 'Review the prepared transaction before approving submission.',
      rejectMessage:
        'User rejected the CIP-0103 transaction submission request',
      origin: params.origin,
      accountAddress: params.accountAddress,
      networkChainId: params.networkChainId,
      payloadLabel: 'Prepared transaction',
      payload: params.transaction,
    });
  }

  async #confirm(args: {
    components: Component[];
    rejectMessage: string;
    rejectData?: Record<string, Json | undefined>;
  }): Promise<void> {
    const approved = await getProvider().request({
      method: 'snap_dialog',
      params: {
        type: DialogType.Confirmation,
        content: panel(args.components),
      },
    });

    if (!approved) {
      throw new Cip103UserRejectedRequestError(
        args.rejectMessage,
        args.rejectData,
      );
    }
  }

  async #confirmTransactionLike(args: {
    title: string;
    intro: string;
    rejectMessage: string;
    origin: string;
    accountAddress: string;
    networkChainId?: string;
    payloadLabel: string;
    payload: Cip103JsonObject;
  }): Promise<void> {
    await this.#confirm({
      rejectMessage: args.rejectMessage,
      rejectData: {
        origin: args.origin,
        accountAddress: args.accountAddress,
        networkChainId: args.networkChainId,
      },
      components: [
        heading(args.title),
        text(args.intro),
        divider(),
        this.#row('Origin', args.origin),
        this.#row('Account', args.accountAddress),
        ...(args.networkChainId
          ? [this.#row('Network', args.networkChainId)]
          : []),
        divider(),
        text(args.payloadLabel),
        text({
          value: this.#stringifyJson(args.payload),
          markdown: false,
        }),
      ],
    });
  }

  #buildSessionConsentComponents(args: {
    intro: string;
    origin: string;
    networkChainId?: string;
    accountAddress?: string;
    accountAddresses?: string[];
    scopes?: Cip103Scope[];
    extraRows?: Component[];
  }): Component[] {
    return [
      heading('CIP-0103 permission request'),
      text(args.intro),
      divider(),
      this.#row('Origin', args.origin),
      ...(args.networkChainId
        ? [this.#row('Network', args.networkChainId)]
        : []),
      ...(args.accountAddress
        ? [this.#row('Account', args.accountAddress)]
        : []),
      ...(args.accountAddresses?.length
        ? [this.#row('Accounts', this.#formatList(args.accountAddresses))]
        : []),
      ...(args.scopes?.length
        ? [this.#row('Scopes', this.#formatList(args.scopes))]
        : []),
      ...(args.extraRows?.length ? [divider(), ...args.extraRows] : []),
    ];
  }

  #row(label: string, value: string): Component {
    return row(
      label,
      text({
        value,
        markdown: false,
      }),
    );
  }

  #formatList(values: readonly string[]): string {
    return values.join(', ');
  }

  #stringifyJson(value: Json): string {
    return JSON.stringify(value, null, 2) ?? 'null';
  }
}

export const dialogService = new DialogService();
