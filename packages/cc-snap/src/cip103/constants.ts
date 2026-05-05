export const CIP103_NAMESPACE = 'cip103';
export const CIP103_METHOD_PREFIX = `${CIP103_NAMESPACE}_`;
export const CIP103_PROTOCOL = 'cip-0103';
export const CIP103_PROTOCOL_VERSION = '1.0.0';
export const CIP103_SESSION_STATE_VERSION = 1;

export const CIP103_DEFAULT_SCOPES = ['accounts:read', 'network:read'] as const;

export const CIP103_SUPPORTED_SCOPES = [
  ...CIP103_DEFAULT_SCOPES,
  'session:read',
  'session:disconnect',
  'message:sign',
  'transaction:sign',
  'ledger:read',
  'accounts:request',
  'transaction:propose',
] as const;

export const CIP103_SUPPORTED_METHODS = [
  'cip103_discover',
  'cip103_getVersion',
  'cip103_connect',
  'cip103_isConnected',
  'cip103_status',
  'cip103_getSession',
  'cip103_disconnect',
  'cip103_getNetwork',
  'cip103_getActiveNetwork',
  'cip103_getAccounts',
  'cip103_listAccounts',
  'cip103_getPrimaryAccount',
  'cip103_requestAccounts',
  'cip103_signMessage',
  'cip103_signTransaction',
  'cip103_submitTransaction',
  'cip103_proposeTransaction',
  'cip103_prepareExecute',
  'cip103_prepareExecuteAndWait',
  'cip103_ledgerApi',
] as const;

export const CIP103_SESSION_STATUSES = [
  'pending',
  'connected',
  'disconnected',
] as const;
