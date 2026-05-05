import { v4 as uuidv4 } from 'uuid';

import {
  CIP103_DEFAULT_SCOPES,
  CIP103_SESSION_STATE_VERSION,
} from './constants';
import { Cip103InvalidRequestError, Cip103UnauthorizedError } from './errors';
import {
  getCip103Session,
  listCip103Sessions,
  removeCip103Session,
  setCip103Session,
  updateCip103Session,
} from './state';
import type { Cip103Scope, Cip103Session, Cip103SessionStatus } from './types';

export type CreateSessionParams = {
  origin: string;
  scopes?: Cip103Scope[];
  networkChainId?: string;
  accountAddresses?: string[];
  status?: Cip103SessionStatus;
};

export type UpdateSessionParams = {
  scopes?: Cip103Scope[];
  networkChainId?: string;
  accountAddresses?: string[];
  status?: Cip103SessionStatus;
};

/**
 * Manages persisted CIP-0103 sessions keyed by dApp origin.
 */
export class SessionManager {
  /**
   * Gets the persisted session for an origin.
   *
   * @param origin - The dApp origin.
   * @returns The persisted session, if present.
   */
  async getSession(origin: string): Promise<Cip103Session | null> {
    return await getCip103Session(origin);
  }

  /**
   * Lists all persisted sessions.
   *
   * @returns Every stored session.
   */
  async listSessions(): Promise<Cip103Session[]> {
    return await listCip103Sessions();
  }

  /**
   * Creates and persists a new session for an origin.
   *
   * @param params - Session creation parameters.
   * @returns The created session.
   */
  async createSession(params: CreateSessionParams): Promise<Cip103Session> {
    this.#assertOrigin(params.origin);

    const now = new Date().toISOString();
    const session: Cip103Session = {
      id: uuidv4(),
      origin: params.origin,
      version: CIP103_SESSION_STATE_VERSION,
      createdAt: now,
      updatedAt: now,
      networkChainId: params.networkChainId,
      accountAddresses: this.#normalizeAccountAddresses(
        params.accountAddresses,
      ),
      scopes: this.#normalizeScopes(params.scopes),
      status: params.status ?? 'connected',
    };

    return await setCip103Session(params.origin, session);
  }

  /**
   * Creates a new session or updates the existing one for an origin.
   *
   * @param params - Session fields to create or merge.
   * @returns The stored session.
   */
  async upsertSession(params: CreateSessionParams): Promise<Cip103Session> {
    const current = await this.getSession(params.origin);

    if (!current) {
      return await this.createSession(params);
    }

    return await this.updateSession(params.origin, {
      scopes: params.scopes,
      networkChainId: params.networkChainId,
      accountAddresses: params.accountAddresses,
      status: params.status,
    });
  }

  /**
   * Updates a persisted session.
   *
   * @param origin - The dApp origin.
   * @param updates - The fields to update.
   * @returns The updated session.
   */
  async updateSession(
    origin: string,
    updates: UpdateSessionParams,
  ): Promise<Cip103Session> {
    this.#assertOrigin(origin);

    return await updateCip103Session(origin, (current) => {
      if (!current) {
        throw new Cip103UnauthorizedError(
          `No active CIP-0103 session found for origin: ${origin}`,
          { origin },
        );
      }

      return {
        ...current,
        updatedAt: new Date().toISOString(),
        networkChainId:
          updates.networkChainId === undefined
            ? current.networkChainId
            : updates.networkChainId,
        accountAddresses:
          updates.accountAddresses === undefined
            ? current.accountAddresses
            : this.#normalizeAccountAddresses(updates.accountAddresses),
        scopes:
          updates.scopes === undefined
            ? current.scopes
            : this.#normalizeScopes(updates.scopes),
        status: updates.status ?? current.status,
      };
    });
  }

  /**
   * Marks a session as disconnected.
   *
   * @param origin - The dApp origin.
   * @returns The updated disconnected session.
   */
  async disconnectSession(origin: string): Promise<Cip103Session> {
    return await this.updateSession(origin, { status: 'disconnected' });
  }

  /**
   * Deletes the persisted session for an origin.
   *
   * @param origin - The dApp origin.
   * @returns True if a stored session was removed.
   */
  async deleteSession(origin: string): Promise<boolean> {
    this.#assertOrigin(origin);
    return await removeCip103Session(origin);
  }

  /**
   * Ensures an origin has a connected session and returns it.
   *
   * @param origin - The dApp origin.
   * @returns The connected session.
   */
  async requireSession(origin: string): Promise<Cip103Session> {
    this.#assertOrigin(origin);

    const session = await this.getSession(origin);

    if (!session || session.status !== 'connected') {
      throw new Cip103UnauthorizedError(
        `No active CIP-0103 session found for origin: ${origin}`,
        { origin },
      );
    }

    return session;
  }

  /**
   * Checks whether a connected session contains the given scope.
   *
   * @param origin - The dApp origin.
   * @param scope - The scope to require.
   * @returns The connected authorized session.
   */
  async requireScope(
    origin: string,
    scope: Cip103Scope,
  ): Promise<Cip103Session> {
    const session = await this.requireSession(origin);

    if (!session.scopes.includes(scope)) {
      throw new Cip103UnauthorizedError(
        `CIP-0103 session for origin ${origin} is missing required scope: ${scope}`,
        { origin, scope },
      );
    }

    return session;
  }

  /**
   * Returns true when an origin has the given scope on a connected session.
   *
   * @param origin - The dApp origin.
   * @param scope - The scope to check.
   * @returns Whether the scope is granted.
   */
  async hasScope(origin: string, scope: Cip103Scope): Promise<boolean> {
    const session = await this.getSession(origin);

    return Boolean(
      session &&
        session.status === 'connected' &&
        session.scopes.includes(scope),
    );
  }

  #assertOrigin(origin: string): void {
    if (!origin.trim()) {
      throw new Cip103InvalidRequestError('CIP-0103 origin must be provided');
    }
  }

  #normalizeScopes(scopes?: Cip103Scope[]): Cip103Scope[] {
    const input = scopes ?? [];
    return [...new Set([...CIP103_DEFAULT_SCOPES, ...input])];
  }

  #normalizeAccountAddresses(addresses?: string[]): string[] {
    return [...new Set(addresses ?? [])];
  }
}

export const sessionManager = new SessionManager();
