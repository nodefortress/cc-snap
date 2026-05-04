import type { SnapState } from '../types/snapState';
import { getStateData, setStateData } from '../utils/snap';
import type { Cip103AuditLogEntry, Cip103Session } from './types';

/**
 * Snap state extended with the CIP-0103 session and audit containers.
 */
export type SnapStateWithCip103 = Omit<SnapState, 'cip103'> & {
  cip103: {
    sessions: Record<string, Cip103Session>;
    audit: {
      entries: Cip103AuditLogEntry[];
    };
  };
};

/**
 * Creates a default snap state with initialized CIP-0103 storage.
 *
 * @returns An empty snap state.
 */
function createEmptySnapState(): SnapStateWithCip103 {
  return {
    accContracts: [],
    erc20Tokens: [],
    networks: [],
    transactions: [],
    cip103: {
      sessions: {},
      audit: {
        entries: [],
      },
    },
  };
}

/**
 * Ensures that the snap state includes the CIP-0103 session container.
 *
 * @param state - The current snap state, if any.
 * @returns The normalized state with initialized CIP-0103 storage.
 */
export function ensureCip103State<TState extends SnapState | undefined>(
  state: TState,
): (TState extends undefined ? SnapStateWithCip103 : TState) &
  SnapStateWithCip103 {
  const nextState = (state ?? createEmptySnapState()) as SnapStateWithCip103;

  if (!nextState.cip103) {
    nextState.cip103 = {
      sessions: {},
      audit: {
        entries: [],
      },
    };
  }

  if (!nextState.cip103.sessions) {
    nextState.cip103.sessions = {};
  }

  if (!nextState.cip103.audit) {
    nextState.cip103.audit = {
      entries: [],
    };
  }

  if (!nextState.cip103.audit.entries) {
    nextState.cip103.audit.entries = [];
  }

  return nextState as (TState extends undefined
    ? SnapStateWithCip103
    : TState) &
    SnapStateWithCip103;
}

/**
 * Loads the persisted snap state and ensures CIP-0103 storage exists.
 *
 * @returns The normalized snap state.
 */
export async function getCip103State(): Promise<SnapStateWithCip103> {
  const state = await getStateData<SnapStateWithCip103>();

  return ensureCip103State(state);
}

/**
 * Gets the persisted CIP-0103 session for an origin.
 *
 * @param origin - The requesting dApp origin.
 * @returns The persisted session, if present.
 */
export async function getCip103Session(
  origin: string,
): Promise<Cip103Session | null> {
  const state = await getCip103State();

  return state.cip103.sessions[origin] ?? null;
}

/**
 * Lists all persisted CIP-0103 sessions.
 *
 * @returns All stored sessions.
 */
export async function listCip103Sessions(): Promise<Cip103Session[]> {
  const state = await getCip103State();

  return Object.values(state.cip103.sessions);
}

/**
 * Persists a CIP-0103 session for an origin.
 *
 * @param origin - The requesting dApp origin.
 * @param session - The session to store.
 * @returns The stored session.
 */
export async function setCip103Session(
  origin: string,
  session: Cip103Session,
): Promise<Cip103Session> {
  const state = await getCip103State();

  state.cip103.sessions[origin] = session;
  await setStateData(state);

  return session;
}

/**
 * Updates a persisted CIP-0103 session for an origin.
 *
 * @param origin - The requesting dApp origin.
 * @param updater - A callback producing the next session state.
 * @returns The updated session.
 */
export async function updateCip103Session(
  origin: string,
  updater: (session: Cip103Session | null) => Cip103Session,
): Promise<Cip103Session> {
  const state = await getCip103State();
  const nextSession = updater(state.cip103.sessions[origin] ?? null);

  state.cip103.sessions[origin] = nextSession;
  await setStateData(state);

  return nextSession;
}

/**
 * Removes a persisted CIP-0103 session for an origin.
 *
 * @param origin - The requesting dApp origin.
 * @returns True if a session was removed.
 */
export async function removeCip103Session(origin: string): Promise<boolean> {
  const state = await getCip103State();

  if (!state.cip103.sessions[origin]) {
    return false;
  }

  delete state.cip103.sessions[origin];
  await setStateData(state);

  return true;
}
