import { useMemo } from 'react';
import { Cip103AuditLogEntry } from 'types';
import {
  Counter,
  EmptyState,
  Entries,
  Entry,
  EntryDetails,
  EntryMeta,
  EntryTitle,
  EntryTopRow,
  Header,
  MetaPill,
  StatusBadge,
  Title,
  Wrapper,
} from './AuditLog.style';

interface Props {
  entries: Cip103AuditLogEntry[];
  title?: string;
  emptyMessage?: string;
  maxEntries?: number;
}

const formatTimestamp = (value: string) => {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

const toStatus = (
  status?: string,
): 'approved' | 'rejected' | 'pending' | 'info' => {
  switch ((status ?? '').toLowerCase()) {
    case 'approved':
    case 'accepted':
    case 'connected':
    case 'success':
      return 'approved';
    case 'rejected':
    case 'disconnected':
    case 'failed':
    case 'error':
      return 'rejected';
    case 'pending':
      return 'pending';
    default:
      return 'info';
  }
};

const getPrimaryLabel = (entry: Cip103AuditLogEntry) => {
  if (entry.method) {
    return entry.method;
  }

  if (entry.action) {
    return entry.action;
  }

  return 'Unknown event';
};

const getDescription = (entry: Cip103AuditLogEntry) => {
  if (entry.description) {
    return entry.description;
  }

  if (entry.origin) {
    return `Origin: ${entry.origin}`;
  }

  return '';
};

export const AuditLogView = ({
  entries,
  title = 'Audit log',
  emptyMessage = 'No connection activity yet.',
  maxEntries,
}: Props) => {
  const items = useMemo(() => {
    const sortedEntries = [...entries].sort((left, right) => {
      return right.timestamp.localeCompare(left.timestamp);
    });

    if (!maxEntries || maxEntries <= 0) {
      return sortedEntries;
    }

    return sortedEntries.slice(0, maxEntries);
  }, [entries, maxEntries]);

  return (
    <Wrapper>
      <Header>
        <Title>{title}</Title>
        <Counter>{items.length} entries</Counter>
      </Header>
      {items.length === 0 ? (
        <EmptyState>{emptyMessage}</EmptyState>
      ) : (
        <Entries>
          {items.map((entry) => {
            const status = toStatus(entry.status);
            const description = getDescription(entry);

            return (
              <Entry key={entry.id}>
                <EntryTopRow>
                  <EntryTitle>{getPrimaryLabel(entry)}</EntryTitle>
                  <StatusBadge status={status}>
                    {entry.status ?? 'info'}
                  </StatusBadge>
                </EntryTopRow>
                <EntryMeta>
                  <MetaPill>{formatTimestamp(entry.timestamp)}</MetaPill>
                  {entry.origin ? <MetaPill>{entry.origin}</MetaPill> : null}
                  {entry.networkChainId ? (
                    <MetaPill>{entry.networkChainId}</MetaPill>
                  ) : null}
                  {entry.accountAddress ? (
                    <MetaPill>{entry.accountAddress}</MetaPill>
                  ) : null}
                </EntryMeta>
                {description ? <EntryDetails>{description}</EntryDetails> : null}
              </Entry>
            );
          })}
        </Entries>
      )}
    </Wrapper>
  );
};
