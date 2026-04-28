# CIP-0103 Developer Guide

This guide explains how Canton Network dApps can discover, connect to, and request wallet operations from `cc-snap` using the CIP-0103 wallet connection surface.

## Overview

CIP-0103 support is exposed through MetaMask's `wallet_invokeSnap` API. dApps call methods in the `cip103_` namespace and the snap handles origin isolation, session persistence, consent prompts, scoped permissions, audit logging, and typed errors.

Key properties:

- Sessions are scoped to the MetaMask-provided dApp `origin`.
- Sensitive methods require explicit user approval in a MetaMask dialog.
- Sessions and audit logs are stored with `snap_manageState`.
- Supported protocol details are available at runtime through `cip103_discover` and `cip103_getVersion`.

## Prerequisites

- MetaMask Flask or a MetaMask version that supports Snaps.
- The `@nodefortress/cc-snap` snap installed by the user.
- A browser provider available as `window.ethereum`.

For local development, start the snap and wallet UI from the repository root:

```bash
yarn setup
yarn start
```

By default this serves:

- Wallet UI: <http://localhost:3000/>
- Snap: <http://localhost:8081/>

## Installing the Snap

Production dApps should request the npm snap ID:

```ts
await window.ethereum.request({
  method: 'wallet_requestSnaps',
  params: {
    'npm:@nodefortress/cc-snap': { version: '*' },
  },
});
```

For local development, use the local snap ID:

```ts
await window.ethereum.request({
  method: 'wallet_requestSnaps',
  params: {
    'local:http://localhost:8081': { version: '*' },
  },
});
```

## Invoking CIP-0103 Methods

Create a small helper in your dApp:

```ts
const snapId = 'npm:@nodefortress/cc-snap';

async function invokeCip103<T>(
  method: string,
  params?: Record<string, unknown>,
) {
  return (await window.ethereum.request({
    method: 'wallet_invokeSnap',
    params: {
      snapId,
      request: params ? { method, params } : { method },
    },
  })) as T;
}
```

## Discovery and Versioning

Use discovery before relying on optional methods or scopes:

```ts
type DiscoverResult = {
  protocol: 'cip-0103';
  version: string;
  methods: string[];
  scopes: string[];
};

const capabilities = await invokeCip103<DiscoverResult>('cip103_discover');
console.log(capabilities.version, capabilities.methods, capabilities.scopes);
```

Supported methods include:

- `cip103_discover`
- `cip103_getVersion`
- `cip103_connect`
- `cip103_getSession`
- `cip103_disconnect`
- `cip103_getNetwork`
- `cip103_getAccounts`
- `cip103_listAccounts`
- `cip103_requestAccounts`
- `cip103_signMessage`
- `cip103_signTransaction`
- `cip103_submitTransaction`
- `cip103_proposeTransaction`

Supported scopes include:

- `accounts:read`
- `network:read`
- `accounts:request`
- `session:read`
- `session:disconnect`
- `message:sign`
- `transaction:sign`
- `transaction:propose`

## Connecting

Request a session with the minimum scopes needed by your dApp:

```ts
type Session = {
  id: string;
  origin: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  networkChainId?: string;
  accountAddresses: string[];
  scopes: string[];
  status: 'pending' | 'connected' | 'disconnected';
};

const { session } = await invokeCip103<{ session: Session }>('cip103_connect', {
  networkChainId: 'canton:mainnet',
  scopes: ['accounts:read', 'network:read', 'message:sign'],
});
```

If the user approves, the snap persists a session for your origin. A later request from another origin cannot reuse it.

## Reading Session, Network, and Accounts

```ts
const currentSession = await invokeCip103<{ session: Session | null }>(
  'cip103_getSession',
);

const network = await invokeCip103<{
  network: { chainId: string; name?: string };
}>('cip103_getNetwork');

const accounts = await invokeCip103<{
  accounts: Array<{ address: string; publicKey?: string; label?: string }>;
}>('cip103_getAccounts');
```

Use `cip103_requestAccounts` when you need the user to approve account access or expanded scopes:

```ts
const result = await invokeCip103('cip103_requestAccounts', {
  networkChainId: 'canton:mainnet',
  scopes: ['accounts:read', 'accounts:request', 'message:sign'],
});
```

## Signing and Transaction Requests

Message signing:

```ts
const signedMessage = await invokeCip103<{ signature: string }>(
  'cip103_signMessage',
  {
    accountAddress: session.accountAddresses[0],
    networkChainId: 'canton:mainnet',
    message: {
      domain: 'example-dapp',
      statement: 'Sign in to Example dApp',
      nonce: crypto.randomUUID(),
    },
  },
);
```

Transaction signing:

```ts
const signedTransaction = await invokeCip103<{ signature: string }>(
  'cip103_signTransaction',
  {
    accountAddress: session.accountAddresses[0],
    networkChainId: 'canton:mainnet',
    transaction: {
      type: 'transfer',
      to: 'party-id-or-address',
      amount: '1.0',
      asset: 'CC',
    },
  },
);
```

Transaction proposal:

```ts
const proposal = await invokeCip103<{
  proposalId: string;
  status: 'accepted' | 'rejected' | 'pending';
}>('cip103_proposeTransaction', {
  accountAddress: session.accountAddresses[0],
  networkChainId: 'canton:mainnet',
  transaction: {
    type: 'transfer',
    to: 'party-id-or-address',
    amount: '1.0',
    asset: 'CC',
  },
});
```

## Disconnecting

```ts
await invokeCip103<{ disconnected: boolean }>('cip103_disconnect');
```

Disconnecting only affects the session for the calling origin.

## Error Handling

CIP-0103 errors are normalized to deterministic JSON-RPC-style codes:

| Code     | Meaning                               |
| -------- | ------------------------------------- |
| `4001`   | User rejected the request             |
| `4100`   | Unauthorized request or missing scope |
| `4200`   | Unsupported method                    |
| `-32600` | Invalid request                       |
| `-32601` | Method not found                      |
| `-32602` | Invalid parameters                    |
| `-32603` | Internal error                        |
| `-32002` | Resource unavailable                  |
| `-32004` | Resource not found                    |

Recommended dApp handling:

```ts
try {
  await invokeCip103('cip103_signMessage', params);
} catch (error) {
  const code = (error as { code?: number }).code;

  if (code === 4001) {
    // User rejected; keep UI state unchanged.
  } else if (code === 4100) {
    // Reconnect or request additional scopes.
  } else {
    // Show a generic retry/error message.
  }
}
```

## Security Recommendations for dApps

- Request only the scopes required for the current user action.
- Always include and verify `networkChainId` when the operation is network-specific.
- Treat account identifiers returned by the snap as origin-scoped user data.
- Do not ask users to sign opaque payloads. Show a human-readable summary in your dApp before calling a signing method.
- Use unique nonces in authentication messages.
- Handle `4001` user rejection as a normal user choice, not as an application failure.

## Wallet UI Audit Log

The wallet UI includes an audit-log component for CIP-0103 connection and signing activity. Wallet UI origins can display all entries; third-party origins are restricted to their own audit entries by the snap state layer.

## Implementation References

- Snap CIP-0103 module: `packages/cc-snap/src/cip103/`
- Snap router integration: `packages/cc-snap/src/index.tsx`
- Origin permission handling: `packages/cc-snap/src/utils/permission.ts`
- Wallet UI audit component: `packages/wallet-ui/src/components/ui/organism/AuditLog/`
- Security review notes: [`cip103-security-review-and-penetration-testing.md`](./cip103-security-review-and-penetration-testing.md)
