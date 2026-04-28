import type { SnapState } from '../types/snapState';
import { getStateData, setStateData } from '../utils';
import {
  ensureCip103State,
  getCip103Session,
  getCip103State,
  listCip103Sessions,
  removeCip103Session,
  setCip103Session,
  updateCip103Session,
} from './state';
import type { Cip103Session } from './types';

jest.mock('../utils');

const mockedGetStateData = getStateData as jest.MockedFunction<
  typeof getStateData
>;
const mockedSetStateData = setStateData as jest.MockedFunction<
  typeof setStateData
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

describe('cip103 persistent session storage', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  describe('ensureCip103State', () => {
    it('creates a default snap state when state is undefined', () => {
      const state = ensureCip103State(undefined);

      expect(state).toMatchObject({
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
      });
    });

    it('hydrates missing cip103 session storage on an existing snap state', () => {
      const state = ensureCip103State({
        accContracts: [],
        erc20Tokens: [],
        networks: [],
        transactions: [],
      } as SnapState);

      expect(state.cip103?.sessions).toStrictEqual({});
    });
  });

  it('loads persisted state and ensures the cip103 container exists', async () => {
    mockedGetStateData.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
    } as SnapState);

    const state = await getCip103State();

    expect(mockedGetStateData).toHaveBeenCalledTimes(1);
    expect(state.cip103?.sessions).toStrictEqual({});
  });

  it('returns null when no session exists for an origin', async () => {
    mockedGetStateData.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    } as SnapState);

    const result = await getCip103Session('https://missing.example');

    expect(result).toBeNull();
  });

  it('persists a session keyed by origin', async () => {
    const state: SnapState = {
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    };
    const session = createSession();

    mockedGetStateData.mockResolvedValue(state);

    const result = await setCip103Session(session.origin, session);

    expect(result).toStrictEqual(session);
    expect(mockedSetStateData).toHaveBeenCalledWith({
      ...state,
      cip103: {
        sessions: {
          [session.origin]: session,
        },
      },
    });
  });

  it('reads back a persisted session by origin', async () => {
    const session = createSession();

    mockedGetStateData.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: {
        sessions: {
          [session.origin]: session,
        },
      },
    } as SnapState);

    const result = await getCip103Session(session.origin);

    expect(result).toStrictEqual(session);
  });

  it('lists all persisted sessions', async () => {
    const sessionA = createSession();
    const sessionB = createSession({
      id: 'session-2',
      origin: 'https://second.example',
    });

    mockedGetStateData.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: {
        sessions: {
          [sessionA.origin]: sessionA,
          [sessionB.origin]: sessionB,
        },
      },
    } as SnapState);

    const result = await listCip103Sessions();

    expect(result).toStrictEqual([sessionA, sessionB]);
  });

  it('updates an existing persisted session', async () => {
    const session = createSession();
    const state: SnapState = {
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: {
        sessions: {
          [session.origin]: session,
        },
      },
    };

    mockedGetStateData.mockResolvedValue(state);

    const updated = await updateCip103Session(session.origin, (current) => ({
      ...(current as Cip103Session),
      updatedAt: '2025-01-02T00:00:00.000Z',
      scopes: ['accounts:read', 'network:read', 'message:sign'],
    }));

    expect(updated.updatedAt).toBe('2025-01-02T00:00:00.000Z');
    expect(updated.scopes).toStrictEqual([
      'accounts:read',
      'network:read',
      'message:sign',
    ]);
    expect(mockedSetStateData).toHaveBeenCalledWith({
      ...state,
      cip103: {
        sessions: {
          [session.origin]: updated,
        },
      },
    });
  });

  it('removes a persisted session and writes the updated state', async () => {
    const session = createSession();
    const state: SnapState = {
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: {
        sessions: {
          [session.origin]: session,
        },
      },
    };

    mockedGetStateData.mockResolvedValue(state);

    const result = await removeCip103Session(session.origin);

    expect(result).toBe(true);
    expect(mockedSetStateData).toHaveBeenCalledWith({
      ...state,
      cip103: {
        sessions: {},
      },
    });
  });

  it('does not write state when removing a missing session', async () => {
    mockedGetStateData.mockResolvedValue({
      accContracts: [],
      erc20Tokens: [],
      networks: [],
      transactions: [],
      cip103: { sessions: {} },
    } as SnapState);

    const result = await removeCip103Session('https://missing.example');

    expect(result).toBe(false);
    expect(mockedSetStateData).not.toHaveBeenCalled();
  });
});
