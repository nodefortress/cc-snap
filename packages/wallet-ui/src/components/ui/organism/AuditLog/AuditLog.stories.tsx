import { Meta } from '@storybook/react';
import { AuditLogView } from './AuditLog.view';

export default {
  title: 'Organism/AuditLog',
  component: AuditLogView,
} as Meta;

const entries = [
  {
    id: '1',
    timestamp: '2025-01-15T10:30:00.000Z',
    origin: 'https://swap.example.app',
    method: 'cip103_connect',
    action: 'connect',
    status: 'approved' as const,
    description: 'Approved wallet connection request for account access.',
    networkChainId: '0x539',
    accountAddress:
      '0x683ec5da50476f84a5d47e822cd4dd35ae3a63c6c1f0725bf28526290d1ee13',
  },
  {
    id: '2',
    timestamp: '2025-01-15T10:32:00.000Z',
    origin: 'https://swap.example.app',
    method: 'cip103_signMessage',
    action: 'sign-message',
    status: 'rejected' as const,
    description: 'Rejected message signature request.',
    networkChainId: '0x539',
    accountAddress:
      '0x683ec5da50476f84a5d47e822cd4dd35ae3a63c6c1f0725bf28526290d1ee13',
  },
  {
    id: '3',
    timestamp: '2025-01-15T10:35:00.000Z',
    origin: 'https://bridge.example.app',
    method: 'cip103_proposeTransaction',
    action: 'propose-transaction',
    status: 'pending' as const,
    description: 'Pending transaction proposal review.',
    networkChainId: '0x539',
  },
];

export const Default = () => <AuditLogView entries={entries} />;

export const Empty = () => <AuditLogView entries={[]} />;
