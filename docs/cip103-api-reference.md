# CIP-0103 API Reference

This reference documents the CIP-0103 JSON-RPC methods exposed by `cc-snap` through MetaMask `wallet_invokeSnap`.

## Invocation Envelope

```ts
await window.ethereum.request({
  method: 'wallet_invokeSnap',
  params: {
    snapId: 'npm:@nodefortress/cc-snap',
    request: {
      method: 'cip103_discover',
      params: {},
    },
  },
});
```

All methods are origin-scoped by MetaMask. The snap receives the dApp origin separately from request params and uses it to isolate sessions and audit access.

## Protocol Constants

- Protocol: `cip-0103`
- Current implementation version: `1.0.0`
- Canton mainnet chain ID: `canton:mainnet`

## Types

```ts
type Cip103Scope =
  | 'accounts:read'
  | 'network:read'
  | 'accounts:request'
  | 'session:read'
  | 'session:disconnect'
  | 'message:sign'
  | 'transaction:sign'
  | 'transaction:propose';

type Cip103NetworkRef = {
  chainId: string;
  name?: string;
};

type Cip103Account = {
  address: string;
  publicKey?: string;
  label?: string;
  network?: Cip103NetworkRef;
};

type Cip103Session = {
  id: string;
  origin: string;
  version: number;
  createdAt: string;
  updatedAt: string;
  networkChainId?: string;
  accountAddresses: string[];
  scopes: Cip103Scope[];
  status: 'pending' | 'connected' | 'disconnected';
};
```

## Methods

### `cip103_discover`

Returns protocol metadata, supported methods, and supported scopes.

Params: `{}`

Result:

```ts
type Result = {
  protocol: 'cip-0103';
  version: string;
  methods: string[];
  scopes: Cip103Scope[];
};
```

### `cip103_getVersion`

Returns the CIP-0103 protocol implementation version.

Params: `{}`

Result:

```ts
type Result = { version: string };
```

### `cip103_connect`

Requests or updates an origin-scoped session. User confirmation is required.

Params:

```ts
type Params = {
  scopes?: Cip103Scope[];
  networkChainId?: string;
};
```

Result:

```ts
type Result = { session: Cip103Session };
```

### `cip103_getSession`

Returns the current origin's session, or `null` when no active session exists.

Params: `{}`

Result:

```ts
type Result = { session: Cip103Session | null };
```

### `cip103_disconnect`

Disconnects the current origin's session.

Params: `{}`

Result:

```ts
type Result = { disconnected: boolean };
```

### `cip103_getNetwork`

Returns the session network or current wallet network visible to the origin.

Params: `{}`

Result:

```ts
type Result = { network: Cip103NetworkRef };
```

### `cip103_getAccounts`

Returns accounts authorized for the current origin and session.

Params: `{}`

Result:

```ts
type Result = { accounts: Cip103Account[] };
```

### `cip103_listAccounts`

Alias-compatible account listing method. It uses the same result shape as `cip103_getAccounts`.

Params: `{}`

Result:

```ts
type Result = { accounts: Cip103Account[] };
```

### `cip103_requestAccounts`

Requests account access or expanded account scopes. User confirmation is required.

Params:

```ts
type Params = {
  scopes?: Cip103Scope[];
  networkChainId?: string;
};
```

Result:

```ts
type Result = {
  accounts: Cip103Account[];
  session?: Cip103Session;
};
```

### `cip103_signMessage`

Requests a signature over a JSON message. Requires an authorized account and the `message:sign` scope.

Params:

```ts
type Params = {
  accountAddress: string;
  message: unknown; // Any JSON value
  networkChainId?: string;
};
```

Result:

```ts
type Result = { signature: string };
```

### `cip103_signTransaction`

Requests a transaction signature. Requires an authorized account and the `transaction:sign` scope.

Params:

```ts
type Params = {
  accountAddress: string;
  transaction: Record<string, unknown>;
  networkChainId?: string;
};
```

Result:

```ts
type Result = { signature: string };
```

### `cip103_submitTransaction`

Submits a transaction request for the authorized account and returns a transaction hash when accepted.

Params:

```ts
type Params = {
  accountAddress: string;
  transaction: Record<string, unknown>;
  networkChainId?: string;
};
```

Result:

```ts
type Result = { transactionHash: string };
```

### `cip103_proposeTransaction`

Creates a transaction proposal for user review. Requires an authorized account and the `transaction:propose` scope.

Params:

```ts
type Params = {
  accountAddress: string;
  transaction: Record<string, unknown>;
  networkChainId?: string;
};
```

Result:

```ts
type Result = {
  proposalId: string;
  status: 'accepted' | 'rejected' | 'pending';
};
```

## Error Codes

| Code     | Name                 | Typical cause                                                        |
| -------- | -------------------- | -------------------------------------------------------------------- |
| `4001`   | User rejected        | User rejected a connection, account, signing, or transaction prompt. |
| `4100`   | Unauthorized         | No session, missing scope, wrong account, or origin not authorized.  |
| `4200`   | Unsupported method   | Method is not supported by the wallet.                               |
| `-32600` | Invalid request      | Malformed JSON-RPC request.                                          |
| `-32601` | Method not found     | Unknown `cip103_*` method.                                           |
| `-32602` | Invalid params       | Params do not match the method schema.                               |
| `-32603` | Internal error       | Internal wallet/snap failure.                                        |
| `-32002` | Resource unavailable | Required wallet resource is temporarily unavailable.                 |
| `-32004` | Resource not found   | Requested account/session/network resource was not found.            |

## JSON Schema Registry

The implementation keeps request and result schemas in `packages/cc-snap/src/cip103/schemas.ts`. Use `cip103_discover` at runtime to avoid hard-coding optional capabilities.
