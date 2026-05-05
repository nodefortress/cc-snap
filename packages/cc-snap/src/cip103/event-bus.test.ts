import { notifySpy, requestSpy } from '../../test/snap-provider.mock';
import { Cip103InternalError, Cip103InvalidRequestError } from './errors';
import { CIP103_EVENT_TYPES, EventBus, eventBus } from './event-bus';

describe('cip103 EventBus', () => {
  let bus: EventBus;

  beforeEach(() => {
    jest.clearAllMocks();
    bus = new EventBus();
  });

  it('exports a shared eventBus instance', () => {
    expect(eventBus).toBeInstanceOf(EventBus);
  });

  it('defines the supported CIP-0103 event types', () => {
    expect(CIP103_EVENT_TYPES).toStrictEqual([
      'cip103.sessionCreated',
      'cip103.sessionUpdated',
      'cip103.sessionDisconnected',
      'cip103.sessionDeleted',
      'cip103.accountsChanged',
      'cip103.networkChanged',
    ]);
  });

  it('subscribes and unsubscribes listeners for a specific event type', async () => {
    const listener = jest.fn();
    const unsubscribe = bus.subscribe('cip103.sessionCreated', listener);

    expect(bus.listenerCount('cip103.sessionCreated')).toBe(1);

    await bus.publish('cip103.sessionCreated', 'https://example.com');

    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();

    expect(bus.listenerCount('cip103.sessionCreated')).toBe(0);
  });

  it('notifies both specific and wildcard listeners', async () => {
    const specificListener = jest.fn();
    const wildcardListener = jest.fn();

    bus.subscribe('cip103.sessionUpdated', specificListener);
    bus.subscribe('*', wildcardListener);

    const event = await bus.publish(
      'cip103.sessionUpdated',
      'https://example.com',
      {
        accountAddresses: ['0xabc'],
      },
      'session-1',
    );

    expect(event).toMatchObject({
      type: 'cip103.sessionUpdated',
      origin: 'https://example.com',
      sessionId: 'session-1',
      payload: {
        accountAddresses: ['0xabc'],
      },
    });
    expect(event.timestamp).toStrictEqual(expect.any(String));
    expect(specificListener).toHaveBeenCalledWith(event);
    expect(wildcardListener).toHaveBeenCalledWith(event);
  });

  it('allows unsubscribe to be called for missing listeners without throwing', () => {
    const listener = jest.fn();

    expect(() => {
      bus.unsubscribe('cip103.sessionDeleted', listener);
    }).not.toThrow();
  });

  it('rejects events with an empty origin', async () => {
    await expect(
      bus.emit({
        type: 'cip103.sessionCreated',
        origin: '   ',
        timestamp: new Date().toISOString(),
      }),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('rejects unsupported event types', async () => {
    await expect(
      bus.emit({
        type: 'cip103.unsupported' as any,
        origin: 'https://example.com',
        timestamp: new Date().toISOString(),
      }),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('surfaces listener failures as a CIP-0103 internal error', async () => {
    bus.subscribe('cip103.networkChanged', async () => {
      throw new Error('boom');
    });

    await expect(
      bus.publish('cip103.networkChanged', 'https://example.com', {
        networkChainId: '0x1',
      }),
    ).rejects.toBeInstanceOf(Cip103InternalError);
  });

  it('sends native notifications through snap_notify', async () => {
    await bus.notify({
      message: 'CIP-0103 session updated',
      severity: 'info',
    });

    expect(requestSpy).not.toHaveBeenCalled();
    expect(notifySpy).toHaveBeenCalledWith({
      type: 'native',
      message: 'CIP-0103 session updated',
      severity: 'info',
    });
  });
});
