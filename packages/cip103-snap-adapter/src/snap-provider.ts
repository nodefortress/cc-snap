// Copyright (c) 2025-2026 nodefortress. All rights reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * SnapSDKProvider — implements the dApp SDK's Provider<DappRpcTypes>
 * by dispatching method calls to the cc-snap via MetaMask's
 * wallet_invokeSnap.
 */

import type { RequestArgs } from '@canton-network/core-types'
import type {
    ConnectResult,
    LedgerApiParams,
    LedgerApiResult,
    PrepareExecuteAndWaitResult,
    PrepareExecuteParams,
    ProviderId,
    ProviderType,
    SignMessageResult,
    StatusEvent,
    TxChangedEvent,
    Wallet,
    dappAPI,
} from '@canton-network/dapp-sdk'

import type { EventListener, SpliceProvider } from './types.js'

// ---------------------------------------------------------------------------
// Canton chain ID — must match cc-snap's CANTON_CHAIN_ID constant.
// Hex-encoded "canton:mainnet".
// ---------------------------------------------------------------------------
const CANTON_CHAIN_ID = '0x63616e746f6e3a6d61696e6e6574'

// ---------------------------------------------------------------------------
// MetaMask helpers
// ---------------------------------------------------------------------------

interface MetaMaskEthereum {
    request(args: { method: string; params?: unknown }): Promise<unknown>
}

function getMetaMask(): MetaMaskEthereum {
    const ethereum = (window as unknown as { ethereum?: MetaMaskEthereum })
        .ethereum
    if (!ethereum) {
        throw new Error('MetaMask not found — install MetaMask Flask')
    }
    return ethereum
}

async function ensureSnapInstalled(
    ethereum: MetaMaskEthereum,
    snapId: string,
    snapVersion: string
): Promise<void> {
    const snaps = (await ethereum.request({
        method: 'wallet_getSnaps',
    })) as Record<string, unknown>
    if (snaps[snapId]) return

    await ethereum.request({
        method: 'wallet_requestSnaps',
        params: { [snapId]: { version: snapVersion } },
    })
}

async function invokeSnap(
    ethereum: MetaMaskEthereum,
    snapId: string,
    method: string,
    params?: unknown
): Promise<unknown> {
    return ethereum.request({
        method: 'wallet_invokeSnap',
        params: {
            snapId,
            request: params != null ? { method, params } : { method },
        },
    })
}

// ---------------------------------------------------------------------------
// SnapSDKProvider — implements SpliceProvider<DappRpcTypes>
// ---------------------------------------------------------------------------

type DappRpcTypes = dappAPI.RpcTypes

export class SnapSDKProvider implements SpliceProvider<DappRpcTypes> {
    private readonly snapId: string
    private readonly snapVersion: string
    private readonly walletUiUrl: string | undefined
    private ethereum: MetaMaskEthereum | null = null
    private installed = false
    private eventListeners: Record<string, EventListener<unknown>[]> = {}

    constructor(snapId: string, snapVersion: string, walletUiUrl?: string) {
        this.snapId = snapId
        this.snapVersion = snapVersion
        this.walletUiUrl = walletUiUrl
    }

    // ── Event handling ────────────────────────────────────

    on<E>(
        event: string,
        listener: EventListener<E>
    ): SpliceProvider<DappRpcTypes> {
        if (!this.eventListeners[event]) {
            this.eventListeners[event] = []
        }
        this.eventListeners[event]!.push(listener as EventListener<unknown>)
        return this
    }

    emit<E>(event: string, ...args: E[]): boolean {
        const fns = this.eventListeners[event]
        if (!fns?.length) return false
        for (const fn of fns) {
            fn(...args)
        }
        return true
    }

    removeListener<E>(
        event: string,
        listenerToRemove: EventListener<E>
    ): SpliceProvider<DappRpcTypes> {
        const fns = this.eventListeners[event]
        if (!fns) return this
        this.eventListeners[event] = fns.filter(
            (fn) => fn !== listenerToRemove
        )
        return this
    }

    // ── Internal snap invocation ──────────────────────────

    private async call(method: string, params?: unknown): Promise<unknown> {
        if (!this.ethereum) {
            this.ethereum = getMetaMask()
        }
        if (!this.installed) {
            await ensureSnapInstalled(
                this.ethereum,
                this.snapId,
                this.snapVersion
            )
            this.installed = true
        }
        return invokeSnap(this.ethereum, this.snapId, method, params)
    }

    // ── Provider.request() dispatch ───────────────────────

    async request<M extends keyof DappRpcTypes>(
        args: RequestArgs<DappRpcTypes, M>
    ): Promise<DappRpcTypes[M]['result']> {
        const method = args.method as keyof DappRpcTypes

        switch (method) {
            case 'status':
                return (await this.snapStatus()) as DappRpcTypes[M]['result']
            case 'connect':
                return (await this.snapConnect()) as DappRpcTypes[M]['result']
            case 'disconnect':
                return (await this
                    .snapDisconnect()) as unknown as DappRpcTypes[M]['result']
            case 'listAccounts':
                return (await this.snapListAccounts()) as DappRpcTypes[M]['result']
            case 'getPrimaryAccount':
                return (await this.snapGetPrimaryAccount()) as DappRpcTypes[M]['result']
            case 'getActiveNetwork':
                return (await this
                    .snapGetActiveNetwork()) as unknown as DappRpcTypes[M]['result']
            case 'prepareExecute':
                return (await this.snapPrepareExecute(
                    (args as RequestArgs<DappRpcTypes, 'prepareExecute'>).params
                )) as unknown as DappRpcTypes[M]['result']
            case 'prepareExecuteAndWait':
                return (await this.snapPrepareExecuteAndWait(
                    (
                        args as RequestArgs<
                            DappRpcTypes,
                            'prepareExecuteAndWait'
                        >
                    ).params
                )) as DappRpcTypes[M]['result']
            case 'signMessage':
                return (await this.snapSignMessage(
                    (args as RequestArgs<DappRpcTypes, 'signMessage'>).params
                        .message
                )) as DappRpcTypes[M]['result']
            case 'ledgerApi':
                return (await this.snapLedgerApi(
                    (args as RequestArgs<DappRpcTypes, 'ledgerApi'>).params
                )) as DappRpcTypes[M]['result']
            case 'accountsChanged':
                return (await this.snapListAccounts()) as DappRpcTypes[M]['result']
            case 'txChanged':
                throw new Error(
                    'Use provider.on("txChanged", ...) for tx updates'
                )
            default:
                throw new Error(`Unsupported method "${String(method)}"`)
        }
    }

    // ── Snap CIP-0103 method wrappers ─────────────────────

    private buildConnectResult(
        raw: Record<string, unknown>
    ): ConnectResult {
        const connection = (raw?.connection ?? raw) as Record<string, unknown>
        return {
            isConnected: Boolean(
                connection?.isConnected ?? raw?.isConnected
            ),
            isNetworkConnected: Boolean(
                connection?.isNetworkConnected ?? raw?.isNetworkConnected ?? true
            ),
            reason: (connection?.reason as string) ?? undefined,
            networkReason: (connection?.networkReason as string) ?? undefined,
        }
    }

    private buildProvider(): dappAPI.Provider {
        return {
            id: this.snapId as ProviderId,
            providerType: 'browser' as ProviderType,
            ...(this.walletUiUrl ? { userUrl: this.walletUiUrl } : {}),
        }
    }

    private buildStatusEvent(raw: Record<string, unknown>): StatusEvent {
        return {
            provider: this.buildProvider(),
            connection: this.buildConnectResult(raw),
            network: (raw?.network as StatusEvent['network']) ?? undefined,
            session: (raw?.session as StatusEvent['session']) ?? undefined,
        }
    }

    private async snapStatus(): Promise<StatusEvent> {
        const raw = ((await this.call('cip103_status')) ?? {}) as Record<
            string,
            unknown
        >
        return this.buildStatusEvent(raw)
    }

    private async snapConnect(): Promise<ConnectResult> {
        const raw = ((await this.call('cip103_connect', {
            networkChainId: CANTON_CHAIN_ID,
            scopes: [
                'accounts:read',
                'network:read',
                'session:read',
                'session:disconnect',
                'message:sign',
                'transaction:sign',
                'ledger:read',
                'accounts:request',
                'transaction:propose',
            ],
        })) ?? {}) as Record<string, unknown>
        const result = this.buildConnectResult(raw)
        this.emit<StatusEvent>('statusChanged', this.buildStatusEvent(raw))
        return result
    }

    private async snapDisconnect(): Promise<null> {
        await this.call('cip103_disconnect')
        const disconnected: StatusEvent = {
            provider: this.buildProvider(),
            connection: {
                isConnected: false,
                isNetworkConnected: false,
            },
        }
        this.emit<StatusEvent>('statusChanged', disconnected)
        return null
    }

    private async snapListAccounts(): Promise<Wallet[]> {
        const raw = await this.call('cip103_listAccounts')
        return (Array.isArray(raw) ? raw : []) as Wallet[]
    }

    private async snapGetPrimaryAccount(): Promise<Wallet | null> {
        const accounts = await this.snapListAccounts()
        return accounts.find((a) => a.primary) ?? accounts[0] ?? null
    }

    private async snapGetActiveNetwork(): Promise<dappAPI.Network> {
        const raw = ((await this.call('cip103_status')) ?? {}) as Record<
            string,
            unknown
        >
        const network = raw?.network as Record<string, unknown> | undefined
        return {
            networkId: (network?.networkId as string) ?? 'canton:unknown',
        } as dappAPI.Network
    }

    private async snapPrepareExecute(
        params: PrepareExecuteParams
    ): Promise<null> {
        await this.call('cip103_prepareExecute', params)
        return null
    }

    private async snapPrepareExecuteAndWait(
        params: PrepareExecuteParams
    ): Promise<PrepareExecuteAndWaitResult> {
        const raw = (await this.call(
            'cip103_prepareExecuteAndWait',
            params
        )) as Record<string, unknown> | null

        // The SDK expects { tx: TxChangedExecutedEvent }
        // The snap may return the tx fields at the top level or nested.
        const tx = (raw?.tx ?? raw) as Record<string, unknown> | null
        const result: PrepareExecuteAndWaitResult = {
            tx: {
                status: 'executed' as const,
                commandId: (tx?.commandId as string) ?? '',
                payload: {
                    updateId:
                        (tx?.updateId as string) ??
                        ((tx?.payload as Record<string, unknown>)
                            ?.updateId as string) ??
                        '',
                    completionOffset: Number(
                        tx?.completionOffset ??
                            (tx?.payload as Record<string, unknown>)
                                ?.completionOffset ??
                            0
                    ),
                },
            },
        }

        this.emit<TxChangedEvent>('txChanged', result.tx)
        return result
    }

    private async snapSignMessage(
        message: string
    ): Promise<SignMessageResult> {
        return (await this.call('cip103_signMessage', {
            message,
        })) as SignMessageResult
    }

    private async snapLedgerApi(
        params: LedgerApiParams
    ): Promise<LedgerApiResult> {
        return (await this.call(
            'cip103_ledgerApi',
            params
        )) as LedgerApiResult
    }
}
