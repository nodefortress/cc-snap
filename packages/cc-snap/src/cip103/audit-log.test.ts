import type { SnapState } from '../types/snapState';
import { getStateData, setStateData } from '../utils/snap';
import {
  auditLog,
  MAX_AUDIT_AGE_MS,
  verifyAuditLogIntegrity,
} from './audit-log';
import type { Cip103AuditLogEntry } from './types';

jest.mock('../utils/snap');

const mockedGetStateData = getStateData as jest.MockedFunction<
  typeof getStateData
>;
const mockedSetStateData = setStateData as jest.MockedFunction<
  typeof setStateData
>;

/**
 *
 * @param overrides
 */
function createAuditEntry(
  overrides: Partial<Cip103AuditLogEntry> = {},
): Cip103AuditLogEntry {
  return {
    id: 'entry-1',
    timestamp: '2025-01-01T00:00:00.000Z',
    origin: 'https://example.com',
    method: 'cip103_connect',
    status: 'approved',
    description: 'Connected',
    entryHash: '0xhash-1',
    ...overrides,
  };
}

/**
 *
 * @param entries
 */
function createState(entries: Cip103AuditLogEntry[] = []): SnapState {
  return {
    accContracts: [],
    erc20Tokens: [],
    networks: [],
    transactions: [],
    cip103: {
      sessions: {},
      audit: {
        entries,
      },
    },
  } as SnapState;
}

describe('AuditLog', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('records append-only entries with hash chaining and persists them', async () => {
    const firstState = createState();
    mockedGetStateData.mockResolvedValue(firstState);

    const firstResult = await auditLog.record({
      id: 'entry-1',
      timestamp: new Date().toISOString(),
      origin: 'https://example.com',
      method: 'cip103_connect',
      status: 'approved',
      description: 'Connected',
    });

    expect(firstResult.prunedCount).toBe(0);
    expect(firstResult.entry.previousEntryHash).toBeUndefined();
    expect(firstResult.entry.entryHash).toStrictEqual(expect.any(String));
    expect(mockedSetStateData).toHaveBeenCalledWith(
      expect.objectContaining({
        cip103: expect.objectContaining({
          audit: {
            entries: [firstResult.entry],
          },
        }),
      }),
    );

    mockedGetStateData.mockResolvedValue(createState([firstResult.entry]));

    const secondResult = await auditLog.record({
      id: 'entry-2',
      timestamp: new Date(Date.now() + 60_000).toISOString(),
      origin: 'https://example.com',
      method: 'cip103_signMessage',
      status: 'approved',
      description: 'Signed message',
    });

    expect(secondResult.entry.previousEntryHash).toBe(
      firstResult.entry.entryHash,
    );
    expect(secondResult.entry.entryHash).toStrictEqual(expect.any(String));
  });

  it('verifies a valid audit hash chain and rejects tampering', async () => {
    mockedGetStateData.mockResolvedValue(createState());
    const firstResult = await auditLog.record({
      id: 'entry-1',
      timestamp: new Date().toISOString(),
      origin: 'https://example.com',
      method: 'cip103_connect',
      status: 'approved',
      description: 'Connected',
    });

    mockedGetStateData.mockResolvedValue(createState([firstResult.entry]));
    const secondResult = await auditLog.record({
      id: 'entry-2',
      timestamp: new Date(Date.now() + 60_000).toISOString(),
      origin: 'https://example.com',
      method: 'cip103_signMessage',
      status: 'approved',
      description: 'Signed message',
    });

    const validEntries = [firstResult.entry, secondResult.entry];

    expect(verifyAuditLogIntegrity(validEntries)).toBe(true);

    expect(
      verifyAuditLogIntegrity([
        validEntries[0],
        {
          ...validEntries[1],
          description: 'Tampered message',
        },
      ]),
    ).toBe(false);
  });

  it('restricts dApp queries to their own origin entries', async () => {
    const entries = [
      createAuditEntry({ id: 'entry-1', origin: 'https://example.com' }),
      createAuditEntry({
        id: 'entry-2',
        origin: 'https://other.example',
        entryHash: '0xhash-2',
      }),
    ];
    mockedGetStateData.mockResolvedValue(createState(entries));

    const result = await auditLog.query('https://example.com', {
      origin: 'https://other.example',
    });

    expect(result).toStrictEqual([entries[0]]);
  });

  it('allows wallet UI origins to query across all origins and filters', async () => {
    const entries = [
      createAuditEntry({
        id: 'entry-1',
        origin: 'https://example.com',
        method: 'cip103_connect',
      }),
      createAuditEntry({
        id: 'entry-2',
        origin: 'https://other.example',
        method: 'cip103_signMessage',
        status: 'rejected',
        timestamp: '2025-01-02T00:00:00.000Z',
        entryHash: '0xhash-2',
      }),
    ];
    mockedGetStateData.mockResolvedValue(createState(entries));

    const result = await auditLog.query('https://ccsnap.io', {
      origin: 'https://other.example',
      method: 'cip103_signMessage',
      status: 'rejected',
      fromTimestamp: '2025-01-01T12:00:00.000Z',
      toTimestamp: '2025-01-03T00:00:00.000Z',
    });

    expect(result).toStrictEqual([entries[1]]);
  });

  it('prunes entries outside the retention window during record', async () => {
    const oldTimestamp = new Date(
      Date.now() - MAX_AUDIT_AGE_MS - 1000,
    ).toISOString();
    const retainedTimestamp = new Date().toISOString();
    const oldEntry = createAuditEntry({
      id: 'old-entry',
      timestamp: oldTimestamp,
      entryHash: '0xold',
    });
    const retainedEntry = createAuditEntry({
      id: 'retained-entry',
      timestamp: retainedTimestamp,
      entryHash: '0xretained',
    });

    mockedGetStateData.mockResolvedValue(
      createState([oldEntry, retainedEntry]),
    );

    const result = await auditLog.record({
      id: 'new-entry',
      timestamp: retainedTimestamp,
      origin: 'https://example.com',
      method: 'cip103_disconnect',
      status: 'approved',
      description: 'Disconnected',
    });

    expect(result.prunedCount).toBe(1);
    expect(mockedSetStateData).toHaveBeenCalledWith(
      expect.objectContaining({
        cip103: expect.objectContaining({
          audit: expect.objectContaining({
            entries: expect.arrayContaining([
              retainedEntry,
              expect.objectContaining({ id: 'new-entry' }),
            ]),
          }),
        }),
      }),
    );
  });
});
