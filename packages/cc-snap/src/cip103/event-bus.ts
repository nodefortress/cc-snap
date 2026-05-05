import type { Json } from '@metamask/snaps-sdk';

import { Cip103InternalError, Cip103InvalidRequestError } from './errors';

declare const snap;

export const CIP103_EVENT_TYPES = [
  'cip103.sessionCreated',
  'cip103.sessionUpdated',
  'cip103.sessionDisconnected',
  'cip103.sessionDeleted',
  'cip103.accountsChanged',
  'cip103.networkChanged',
] as const;

export type Cip103EventType = (typeof CIP103_EVENT_TYPES)[number];

export type Cip103EventPayload =
  | Json
  | {
      sessionId?: string;
      accountAddresses?: string[];
      networkChainId?: string;
      [key: string]: Json | string[] | undefined;
    }
  | null;

export type Cip103Event = {
  type: Cip103EventType;
  origin: string;
  sessionId?: string;
  timestamp: string;
  payload?: Cip103EventPayload;
};

export type Cip103EventListener = (event: Cip103Event) => void | Promise<void>;

export type Cip103EventNotificationParams = {
  message: string;
  severity?: 'info' | 'warning' | 'danger';
};

/**
 * Lightweight in-memory event bus for CIP-0103 session and account lifecycle
 * changes. Listeners are isolated so a single subscriber cannot prevent other
 * subscribers from receiving an event.
 */
export class EventBus {
  readonly #listeners = new Map<
    Cip103EventType | '*',
    Set<Cip103EventListener>
  >();

  /**
   * Subscribes a listener to a specific event type or all events via `*`.
   *
   * @param eventType - The event type to subscribe to.
   * @param listener - The listener to invoke when matching events are emitted.
   * @returns A function that unsubscribes the listener.
   */
  subscribe(
    eventType: Cip103EventType | '*',
    listener: Cip103EventListener,
  ): () => void {
    const listeners = this.#listeners.get(eventType) ?? new Set();
    listeners.add(listener);
    this.#listeners.set(eventType, listeners);

    return () => {
      this.unsubscribe(eventType, listener);
    };
  }

  /**
   * Removes a listener from a specific event type.
   *
   * @param eventType - The event type associated with the listener.
   * @param listener - The listener to remove.
   */
  unsubscribe(
    eventType: Cip103EventType | '*',
    listener: Cip103EventListener,
  ): void {
    const listeners = this.#listeners.get(eventType);

    if (!listeners) {
      return;
    }

    listeners.delete(listener);

    if (listeners.size === 0) {
      this.#listeners.delete(eventType);
    }
  }

  /**
   * Emits a typed event to all listeners registered for the exact event type
   * and wildcard listeners.
   *
   * @param event - The event to emit.
   */
  async emit(event: Cip103Event): Promise<void> {
    this.#assertEvent(event);

    const listeners = [
      ...(this.#listeners.get(event.type) ?? []),
      ...(this.#listeners.get('*') ?? []),
    ];

    const results = await Promise.allSettled(
      listeners.map(async (listener) => await listener(event)),
    );

    const rejected = results.find(
      (result): result is PromiseRejectedResult => result.status === 'rejected',
    );

    if (rejected) {
      throw new Cip103InternalError('CIP-0103 event listener failed', {
        eventType: event.type,
        origin: event.origin,
      });
    }
  }

  /**
   * Convenience helper that constructs an event and emits it.
   *
   * @param type - The CIP-0103 event type.
   * @param origin - The dApp origin associated with the event.
   * @param payload - Optional event payload.
   * @param sessionId - Optional session identifier.
   */
  async publish(
    type: Cip103EventType,
    origin: string,
    payload?: Cip103EventPayload,
    sessionId?: string,
  ): Promise<Cip103Event> {
    const event: Cip103Event = {
      type,
      origin,
      sessionId,
      timestamp: new Date().toISOString(),
      payload,
    };

    await this.emit(event);

    return event;
  }

  /**
   * Sends a best-effort MetaMask notification for a CIP-0103 event-related
   * message.
   *
   * @param params - Notification content and severity.
   */
  async notify(params: Cip103EventNotificationParams): Promise<void> {
    await snap.request({
      method: 'snap_notify',
      params: {
        type: 'native',
        message: params.message,
        ...(params.severity ? { severity: params.severity } : {}),
      },
    });
  }

  /**
   * Returns the number of listeners registered for a specific event type.
   * Primarily intended for tests.
   *
   * @param eventType - The event type to inspect.
   * @returns The listener count.
   */
  listenerCount(eventType: Cip103EventType | '*'): number {
    return this.#listeners.get(eventType)?.size ?? 0;
  }

  #assertEvent(event: Cip103Event): void {
    if (!event.origin.trim()) {
      throw new Cip103InvalidRequestError(
        'CIP-0103 event origin must be provided',
      );
    }

    if (!CIP103_EVENT_TYPES.includes(event.type)) {
      throw new Cip103InvalidRequestError('Unsupported CIP-0103 event type', {
        eventType: event.type,
      });
    }
  }
}

export const eventBus = new EventBus();
