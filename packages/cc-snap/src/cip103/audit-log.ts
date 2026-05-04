import { utils as ethersUtils } from 'ethers';

import { setStateData } from '../utils';
import { walletUIDappOrigins } from '../utils/permission';
import { getCip103State } from './state';
import type {
  Cip103AuditLogEntry,
  Cip103AuditLogQuery,
  Cip103AuditLogRecordInput,
  Cip103AuditLogRecordResult,
} from './types';

const MAX_AUDIT_ENTRIES = 1000;
const MAX_AUDIT_AGE_MS = 30 * 24 * 60 * 60 * 1000;

/**
 * Creates a deterministic hash for an audit entry payload.
 *
 * @param entry - The entry to hash.
 * @returns The hex-encoded entry hash.
 */
function hashEntry(entry: Omit<Cip103AuditLogEntry, 'entryHash'>): string {
  return ethersUtils.sha256(ethersUtils.toUtf8Bytes(JSON.stringify(entry)));
}

/**
 * Returns true when an audit entry timestamp is within the retention window.
 * Invalid timestamps are retained so malformed legacy data is not silently lost.
 *
 * @param entry - The entry to check.
 * @param nowMs - The current time in milliseconds.
 * @returns Whether the entry should be retained by age.
 */
function isWithinRetentionWindow(
  entry: Cip103AuditLogEntry,
  nowMs: number,
): boolean {
  const timestampMs = Date.parse(entry.timestamp);

  if (Number.isNaN(timestampMs)) {
    return true;
  }

  return nowMs - timestampMs <= MAX_AUDIT_AGE_MS;
}

/**
 * Prunes audit entries by age first, then by count, preserving append order.
 *
 * @param entries - The entries to prune.
 * @param nowMs - The current time in milliseconds.
 * @returns The retained entries.
 */
function pruneEntries(
  entries: Cip103AuditLogEntry[],
  nowMs: number,
): Cip103AuditLogEntry[] {
  const retainedByAge = entries.filter((entry) =>
    isWithinRetentionWindow(entry, nowMs),
  );

  if (retainedByAge.length <= MAX_AUDIT_ENTRIES) {
    return retainedByAge;
  }

  return retainedByAge.slice(retainedByAge.length - MAX_AUDIT_ENTRIES);
}

/**
 * Verifies the integrity of a hash-chained audit log.
 *
 * @param entries - The entries to verify in append order.
 * @returns True when the entire chain is valid.
 */
export function verifyAuditLogIntegrity(
  entries: Cip103AuditLogEntry[],
): boolean {
  let previousEntryHash: string | undefined;

  for (const entry of entries) {
    if ((entry.previousEntryHash ?? undefined) !== previousEntryHash) {
      return false;
    }

    const { entryHash, ...hashableEntry } = entry;
    const expectedHash = hashEntry(hashableEntry);

    if (entryHash !== expectedHash) {
      return false;
    }

    previousEntryHash = entryHash;
  }

  return true;
}

/**
 * Append-only audit log persisted in encrypted snap state.
 */
export class AuditLog {
  /**
   * Records a new audit entry and synchronously persists it to snap state.
   * Retention pruning is applied during the same write.
   *
   * @param input - The entry fields to record.
   * @returns The stored entry plus prune metadata.
   */
  async record(
    input: Cip103AuditLogRecordInput,
  ): Promise<Cip103AuditLogRecordResult> {
    const state = await getCip103State();
    const existingEntries = state.cip103.audit.entries;
    const previousEntry = existingEntries[existingEntries.length - 1];
    const timestamp = input.timestamp ?? new Date().toISOString();

    const entryWithoutHash: Omit<Cip103AuditLogEntry, 'entryHash'> = {
      id: input.id,
      timestamp,
      origin: input.origin,
      method: input.method,
      action: input.action,
      status: input.status,
      description: input.description,
      networkChainId: input.networkChainId,
      accountAddress: input.accountAddress,
      sessionId: input.sessionId,
      metadata: input.metadata,
      previousEntryHash: previousEntry?.entryHash,
    };

    const nextEntry: Cip103AuditLogEntry = {
      ...entryWithoutHash,
      entryHash: hashEntry(entryWithoutHash),
    };

    const nextEntries = pruneEntries(
      [...existingEntries, nextEntry],
      Date.now(),
    );
    const prunedCount = existingEntries.length + 1 - nextEntries.length;

    state.cip103.audit.entries = nextEntries;
    await setStateData(state);

    return {
      entry: nextEntry,
      prunedCount,
    };
  }

  /**
   * Queries audit entries with origin-aware access controls.
   * Wallet UI origins may query all entries; dApp origins are restricted to
   * their own entries regardless of requested filters.
   *
   * @param requesterOrigin - The origin performing the query.
   * @param query - Optional filters.
   * @returns Matching entries in append order.
   */
  async query(
    requesterOrigin: string,
    query: Cip103AuditLogQuery = {},
  ): Promise<Cip103AuditLogEntry[]> {
    const state = await getCip103State();
    const isWalletUiOrigin = walletUIDappOrigins.includes(requesterOrigin);
    const accessibleOrigin = isWalletUiOrigin ? query.origin : requesterOrigin;

    return state.cip103.audit.entries.filter((entry) => {
      if (accessibleOrigin && entry.origin !== accessibleOrigin) {
        return false;
      }

      if (query.method && entry.method !== query.method) {
        return false;
      }

      if (query.status && entry.status !== query.status) {
        return false;
      }

      if (query.fromTimestamp && entry.timestamp < query.fromTimestamp) {
        return false;
      }

      if (query.toTimestamp && entry.timestamp > query.toTimestamp) {
        return false;
      }

      return true;
    });
  }
}

export const auditLog = new AuditLog();
export { MAX_AUDIT_AGE_MS, MAX_AUDIT_ENTRIES };
