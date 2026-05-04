// Copyright (c) 2025-2026 nodefortress. All rights reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * SnapAdapter — the ProviderAdapter to register with @canton-network/dapp-sdk.
 *
 * Bridges the cc-snap's CIP-0103 methods (via wallet_invokeSnap) into a
 * ProviderAdapter that the SDK's DiscoveryClient can register, display in
 * the wallet picker, and connect through.
 *
 * Usage:
 *   import { SnapAdapter } from '@nodefortress/cip103-snap-adapter'
 *   import { connect } from '@canton-network/dapp-sdk'
 *
 *   const snapAdapter = new SnapAdapter({
 *       snapId: 'npm:@nodefortress/cc-snap',
 *       name:   'CC Snap',
 *   })
 *
 *   await connect({ additionalAdapters: [snapAdapter] })
 */

import type {
    ProviderAdapter,
    ProviderId,
    ProviderType,
    WalletInfo,
    dappAPI,
} from '@canton-network/dapp-sdk'

import { CC_SNAP_LOGO_SVG } from './assets.js'
import { SnapSDKProvider } from './snap-provider.js'
import type { SpliceProvider } from './types.js'

type DappRpcTypes = dappAPI.RpcTypes

export interface SnapAdapterConfig {
    /**
     * Snap ID, e.g. `'npm:@nodefortress/cc-snap'` for the published snap or
     * `'local:http://localhost:8081'` during development.
     */
    snapId: string

    /**
     * Version constraint for `wallet_requestSnaps`. Defaults to `'*'`
     * (any installed version).
     */
    snapVersion?: string

    /**
     * Display name shown in the wallet picker.
     */
    name: string

    /**
     * Stable identifier for this adapter. Defaults to `snapId`.
     * Use this if you want the SDK to deduplicate/restore the same wallet
     * across page loads.
     */
    providerId?: string

    /**
     * Optional icon (data URL or absolute URL). If omitted, the bundled
     * CC Snap SVG logo is used.
     */
    icon?: string

    /**
     * Optional description shown in the wallet picker.
     */
    description?: string

    /**
     * URL of the wallet UI that `sdk.open()` should navigate to.
     *
     * The dApp SDK posts a `SPLICE_WALLET_EXT_OPEN` message when a dApp
     * calls `sdk.open()`. Browser-extension wallets normally have a
     * content script that intercepts this. MetaMask Snaps don't, so the
     * adapter intercepts it and opens this URL in a new tab instead.
     *
     * Defaults to `'https://ccsnap.io/'`. Pass an empty string or
     * `undefined` to disable the open-in-tab behavior.
     */
    walletUiUrl?: string
}

const DEFAULT_WALLET_UI_URL = 'https://ccsnap.io/'

/**
 * MetaMask-Snap-backed ProviderAdapter for the Canton dApp SDK.
 */
export class SnapAdapter implements ProviderAdapter {
    readonly providerId: ProviderId
    readonly name: string
    readonly type: ProviderType = 'browser' as ProviderType
    readonly icon: string | undefined
    readonly rpcUrl: string

    private readonly snapId: string
    private readonly snapVersion: string
    private readonly walletUiUrl: string | undefined
    private readonly description: string | undefined

    private providerInstance: SnapSDKProvider | null = null
    private openListener: ((event: MessageEvent) => void) | null = null

    constructor(config: SnapAdapterConfig) {
        this.snapId = config.snapId
        this.snapVersion = config.snapVersion ?? '*'
        this.walletUiUrl =
            config.walletUiUrl === undefined
                ? DEFAULT_WALLET_UI_URL
                : config.walletUiUrl || undefined
        this.providerId = (config.providerId ?? config.snapId) as ProviderId
        this.name = config.name
        this.rpcUrl = ''
        this.icon = config.icon ?? CC_SNAP_LOGO_SVG
        this.description =
            config.description ??
            'Connect via CC Snap (CIP-0103)'

        // Listen for the SDK's "open wallet" postMessage.
        // When type === 'browser', DappClient.open() sends a
        // SPLICE_WALLET_EXT_OPEN message. Normally a browser-extension
        // content script handles it, but MetaMask Snaps don't have one.
        // We intercept it here and open the wallet UI in a new tab.
        if (typeof window !== 'undefined' && this.walletUiUrl) {
            const targetUrl = this.walletUiUrl
            this.openListener = (event: MessageEvent) => {
                if (event.data?.type === 'SPLICE_WALLET_EXT_OPEN') {
                    window.open(targetUrl, '_blank')
                }
            }
            window.addEventListener('message', this.openListener)
        }
    }

    getInfo(): WalletInfo {
        return {
            providerId: this.providerId,
            name: this.name,
            type: this.type,
            description: this.description,
            icon: this.icon,
            url: this.rpcUrl,
        }
    }

    async detect(): Promise<boolean> {
        return (
            typeof window !== 'undefined' &&
            !!(window as unknown as { ethereum?: unknown }).ethereum
        )
    }

    provider(): SpliceProvider<DappRpcTypes> {
        if (!this.providerInstance) {
            this.providerInstance = new SnapSDKProvider(
                this.snapId,
                this.snapVersion,
                this.walletUiUrl
            )
        }
        return this.providerInstance
    }

    teardown(): void {
        this.providerInstance = null
        if (this.openListener && typeof window !== 'undefined') {
            window.removeEventListener('message', this.openListener)
            this.openListener = null
        }
    }

    async restore(): Promise<SpliceProvider<DappRpcTypes> | null> {
        const p = this.provider()
        try {
            const status = await p.request({ method: 'status' })
            return status.connection.isConnected ? p : null
        } catch {
            return null
        }
    }
}
