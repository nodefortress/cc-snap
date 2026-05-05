// Copyright (c) 2025-2026 nodefortress. All rights reserved.
// SPDX-License-Identifier: Apache-2.0

import type { RequestArgs, UnknownRpcTypes } from '@canton-network/core-types'

/**
 * Minimal Provider interface — mirrors @canton-network/core-splice-provider's
 * `Provider<T>`. Defined inline so we don't need a hard dep on core-splice-provider.
 *
 * The dApp SDK's DiscoveryClient calls `.request()`, `.on()`, `.emit()`,
 * `.removeListener()` — that's all we need to implement.
 */
export type EventListener<T> = (...args: T[]) => void

export interface SpliceProvider<T extends UnknownRpcTypes> {
    request<M extends keyof T>(
        args: RequestArgs<T, M>
    ): Promise<T[M]['result']>
    on<E>(event: string, listener: EventListener<E>): SpliceProvider<T>
    emit<E>(event: string, ...args: E[]): boolean
    removeListener<E>(
        event: string,
        listenerToRemove: EventListener<E>
    ): SpliceProvider<T>
}
