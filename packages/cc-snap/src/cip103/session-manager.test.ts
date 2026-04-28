import { Cip103InvalidRequestError, Cip103UnauthorizedError } from './errors';
import { sessionManager, SessionManager } from './session-manager';
import {
  getCip103Session,
  listCip103Sessions,
  removeCip103Session,
  setCip103Session,
  updateCip103Session,
} from './state';
import type { Cip103Session } from './types';

jest.mock('./state');

const mockedGetCip103Session = getCip103Session as jest.MockedFunction<
  typeof getCip103Session
>;
const mockedListCip103Sessions = listCip103Sessions as jest.MockedFunction<
  typeof listCip103Sessions
>;
const mockedRemoveCip103Session = removeCip103Session as jest.MockedFunction<
  typeof removeCip103Session
>;
const mockedSetCip103Session = setCip103Session as jest.MockedFunction<
  typeof setCip103Session
>;
const mockedUpdateCip103Session = updateCip103Session as jest.MockedFunction<
  typeof updateCip103Session
>;

/**
 * Creates a test CIP-0103 session.
 *
 * @param overrides - Session fields to override.
 * @returns A complete session object.
 */
function createSession(overrides: Partial<Cip103Session> = {}): Cip103Session {
  return {
    id: 'session-1',
    origin: 'https://example.com',
    version: 1,
    createdAt: '2025-01-01T00:00:00.000Z',
    updatedAt: '2025-01-01T00:00:00.000Z',
    networkChainId: '0x1',
    accountAddresses: ['0xabc'],
    scopes: ['accounts:read', 'network:read'],
    status: 'connected',
    ...overrides,
  };
}

describe('SessionManager', () => {
  let manager: SessionManager;

  beforeEach(() => {
    jest.resetAllMocks();
    manager = new SessionManager();
  });

  it('exports a shared sessionManager instance', () => {
    expect(sessionManager).toBeInstanceOf(SessionManager);
  });

  it('gets a session by origin', async () => {
    const session = createSession();
    mockedGetCip103Session.mockResolvedValue(session);

    const result = await manager.getSession(session.origin);

    expect(result).toStrictEqual(session);
    expect(mockedGetCip103Session).toHaveBeenCalledWith(session.origin);
  });

  it('lists all sessions', async () => {
    const sessions = [createSession()];
    mockedListCip103Sessions.mockResolvedValue(sessions);

    const result = await manager.listSessions();

    expect(result).toStrictEqual(sessions);
    expect(mockedListCip103Sessions).toHaveBeenCalledTimes(1);
  });

  it('creates a session with default scopes and connected status', async () => {
    mockedSetCip103Session.mockImplementation(async (_origin, session) => {
      return session;
    });

    const result = await manager.createSession({
      origin: 'https://example.com',
      scopes: ['message:sign', 'accounts:read'],
      networkChainId: '0x1',
      accountAddresses: ['0xabc', '0xabc', '0xdef'],
    });

    expect(result).toMatchObject({
      origin: 'https://example.com',
      version: 1,
      networkChainId: '0x1',
      accountAddresses: ['0xabc', '0xdef'],
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      status: 'connected',
    });
    expect(result.id).toStrictEqual(expect.any(String));
    expect(result.createdAt).toStrictEqual(expect.any(String));
    expect(result.updatedAt).toStrictEqual(expect.any(String));
    expect(mockedSetCip103Session).toHaveBeenCalledWith(
      'https://example.com',
      expect.objectContaining({ origin: 'https://example.com' }),
    );
  });

  it('allows creating a session with a custom status', async () => {
    mockedSetCip103Session.mockImplementation(async (_origin, session) => {
      return session;
    });

    const result = await manager.createSession({
      origin: 'https://example.com',
      status: 'pending',
    });

    expect(result.status).toBe('pending');
  });

  it('rejects empty origins when creating sessions', async () => {
    await expect(
      manager.createSession({ origin: '   ' }),
    ).rejects.toBeInstanceOf(Cip103InvalidRequestError);
  });

  it('creates a new session during upsert when none exists', async () => {
    mockedGetCip103Session.mockResolvedValue(null);
    mockedSetCip103Session.mockImplementation(async (_origin, session) => {
      return session;
    });

    const result = await manager.upsertSession({
      origin: 'https://example.com',
      scopes: ['transaction:sign'],
    });

    expect(mockedGetCip103Session).toHaveBeenCalledWith('https://example.com');
    expect(result.scopes).toStrictEqual([
      'accounts:read',
      'network:read',
      'transaction:sign',
    ]);
  });

  it('updates an existing session during upsert when one exists', async () => {
    const current = createSession();
    const updated = createSession({
      scopes: ['accounts:read', 'network:read', 'message:sign'],
      updatedAt: '2025-01-02T00:00:00.000Z',
    });

    mockedGetCip103Session.mockResolvedValue(current);
    mockedUpdateCip103Session.mockImplementation(async (_origin, updater) => {
      return updater(current);
    });

    const result = await manager.upsertSession({
      origin: current.origin,
      scopes: ['message:sign'],
    });

    expect(mockedUpdateCip103Session).toHaveBeenCalledWith(
      current.origin,
      expect.any(Function),
    );
    expect(result.scopes).toStrictEqual(updated.scopes);
    expect(result.updatedAt).toStrictEqual(expect.any(String));
  });

  it('updates an existing session', async () => {
    const current = createSession();

    mockedUpdateCip103Session.mockImplementation(async (_origin, updater) => {
      return updater(current);
    });

    const result = await manager.updateSession(current.origin, {
      status: 'disconnected',
      scopes: ['session:disconnect'],
      accountAddresses: ['0xdef', '0xdef'],
      networkChainId: '0x2',
    });

    expect(result).toMatchObject({
      origin: current.origin,
      status: 'disconnected',
      scopes: ['accounts:read', 'network:read', 'session:disconnect'],
      accountAddresses: ['0xdef'],
      networkChainId: '0x2',
    });
    expect(result.updatedAt).toStrictEqual(expect.any(String));
  });

  it('throws unauthorized when updating a missing session', async () => {
    mockedUpdateCip103Session.mockImplementation(async (_origin, updater) => {
      return updater(null);
    });

    await expect(
      manager.updateSession('https://missing.example', { status: 'connected' }),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('disconnects a session by updating its status', async () => {
    const current = createSession();

    mockedUpdateCip103Session.mockImplementation(async (_origin, updater) => {
      return updater(current);
    });

    const result = await manager.disconnectSession(current.origin);

    expect(result.status).toBe('disconnected');
  });

  it('deletes a session by origin', async () => {
    mockedRemoveCip103Session.mockResolvedValue(true);

    const result = await manager.deleteSession('https://example.com');

    expect(result).toBe(true);
    expect(mockedRemoveCip103Session).toHaveBeenCalledWith(
      'https://example.com',
    );
  });

  it('requires an active connected session', async () => {
    const session = createSession();
    mockedGetCip103Session.mockResolvedValue(session);

    const result = await manager.requireSession(session.origin);

    expect(result).toStrictEqual(session);
  });

  it('rejects when requiring a missing session', async () => {
    mockedGetCip103Session.mockResolvedValue(null);

    await expect(
      manager.requireSession('https://missing.example'),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('rejects when requiring a disconnected session', async () => {
    mockedGetCip103Session.mockResolvedValue(
      createSession({ status: 'disconnected' }),
    );

    await expect(
      manager.requireSession('https://example.com'),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('requires a granted scope on the active session', async () => {
    const session = createSession({
      scopes: ['accounts:read', 'network:read', 'message:sign'],
    });
    mockedGetCip103Session.mockResolvedValue(session);

    const result = await manager.requireScope(session.origin, 'message:sign');

    expect(result).toStrictEqual(session);
  });

  it('rejects when the required scope is missing', async () => {
    mockedGetCip103Session.mockResolvedValue(createSession());

    await expect(
      manager.requireScope('https://example.com', 'message:sign'),
    ).rejects.toBeInstanceOf(Cip103UnauthorizedError);
  });

  it('returns whether a connected session has a given scope', async () => {
    mockedGetCip103Session.mockResolvedValue(
      createSession({
        scopes: ['accounts:read', 'network:read', 'message:sign'],
      }),
    );

    const hasGrantedScope = await manager.hasScope(
      'https://example.com',
      'message:sign',
    );
    const hasMissingScope = await manager.hasScope(
      'https://example.com',
      'transaction:sign',
    );

    expect(hasGrantedScope).toBe(true);
    expect(hasMissingScope).toBe(false);
  });

  it('returns false for missing or disconnected sessions when checking scopes', async () => {
    mockedGetCip103Session.mockResolvedValueOnce(null);
    mockedGetCip103Session.mockResolvedValueOnce(
      createSession({ status: 'disconnected' }),
    );

    const missingResult = await manager.hasScope(
      'https://missing.example',
      'accounts:read',
    );
    const disconnectedResult = await manager.hasScope(
      'https://example.com',
      'accounts:read',
    );

    expect(missingResult).toBe(false);
    expect(disconnectedResult).toBe(false);
  });
});
