// Copyright (c) 2025-2026 nodefortress. All rights reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * @nodefortress/cip103-snap-adapter
 *
 * MetaMask Snap ProviderAdapter for the Canton Network dApp SDK.
 *
 * @example
 *   import { SnapAdapter } from '@nodefortress/cip103-snap-adapter'
 *   import { connect } from '@canton-network/dapp-sdk'
 *
 *   const snapAdapter = new SnapAdapter({
 *       snapId: 'npm:@nodefortress/cc-snap',
 *       name:   'CC Snap',
 *   })
 *
 *   const provider = await connect({ additionalAdapters: [snapAdapter] })
 */

export { SnapAdapter } from './snap-adapter.js'
export type { SnapAdapterConfig } from './snap-adapter.js'

export { SnapSDKProvider } from './snap-provider.js'

export { CC_SNAP_LOGO_SVG } from './assets.js'

export type { SpliceProvider, EventListener } from './types.js'
