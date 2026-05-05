# @nodefortress/cip103-snap-adapter

A **MetaMask Snap ProviderAdapter** for the [Canton Network dApp SDK](https://www.npmjs.com/package/@canton-network/dapp-sdk). Bridges the [`cc-snap`](https://www.npmjs.com/package/@nodefortress/cc-snap)'s CIP-0103 methods to your dApp via MetaMask's `wallet_invokeSnap`.

This is the snap-side equivalent of `@canton-network/sdk-support-provider-adapter-loop` — drop it into the SDK's `additionalAdapters` and CC Snap shows up in the wallet picker alongside Loop, WalletConnect, etc.

---

## Install

```bash
npm install @nodefortress/cip103-snap-adapter @canton-network/dapp-sdk @canton-network/core-types
# or
yarn add @nodefortress/cip103-snap-adapter @canton-network/dapp-sdk @canton-network/core-types
```

`@canton-network/dapp-sdk` and `@canton-network/core-types` are **peer dependencies** — bring your own version (`>=1.0.0`).

---

## Quick start

```ts
import { SnapAdapter } from '@nodefortress/cip103-snap-adapter'
import { connect } from '@canton-network/dapp-sdk'

const snapAdapter = new SnapAdapter({
    snapId: 'npm:@nodefortress/cc-snap',     // or 'local:http://localhost:8081' for dev
    name:   'CC Snap',
})

// Adds the snap to the wallet picker and connects to the chosen wallet
const provider = await connect({ additionalAdapters: [snapAdapter] })

const accounts = await provider.request({ method: 'listAccounts' })
console.log(accounts)
```

That's it — the SDK now knows about MetaMask Snaps. Everything else (RPC dispatch, events, session restore) is handled by the adapter.

---

## API

### `new SnapAdapter(config)`

| Option | Type | Default | Notes |
|---|---|---|---|
| `snapId` *(required)* | `string` | — | `npm:@nodefortress/cc-snap` for prod, `local:http://localhost:8081` for dev |
| `name` *(required)* | `string` | — | Display name in the wallet picker |
| `snapVersion` | `string` | `'*'` | Version constraint passed to `wallet_requestSnaps` |
| `providerId` | `string` | `snapId` | Stable adapter ID for SDK dedup/restore |
| `icon` | `string` (URL or data-URI) | bundled CC SVG | Icon for the wallet picker |
| `description` | `string` | `'Connect via CC Snap (CIP-0103)'` | |
| `walletUiUrl` | `string` | `'https://ccsnap.io/'` | Where `sdk.open()` opens. Pass `''` to disable. |

### Provider methods (CIP-0103)

The adapter implements every method declared by `dappAPI.RpcTypes`:

- **Status / lifecycle:** `status`, `connect`, `disconnect`
- **Accounts:** `listAccounts`, `getPrimaryAccount`
- **Network:** `getActiveNetwork`
- **Transactions:** `prepareExecute`, `prepareExecuteAndWait`
- **Signing:** `signMessage`
- **Ledger reads:** `ledgerApi`
- **Events:** `statusChanged`, `accountsChanged`, `txChanged` (via `provider.on(...)`)

---

## Architecture

```
┌────────┐    ┌──────────────────────┐    ┌──────────┐    ┌──────────┐    ┌────────────┐
│  dApp  │───▶│ @nodefortress/       │───▶│ MetaMask │───▶│  cc-snap │───▶│ wallet-api │
│        │    │ cip103-snap-adapter  │    │  (Flask) │    │(cip103_*)│    │ (CIP-0103) │
│ sdk.   │    │ (this package)       │    │  invoke  │    │  router  │    │            │
│ xxx()  │    │                      │    │   Snap   │    │          │    │            │
└────────┘    └──────────────────────┘    └──────────┘    └──────────┘    └────────────┘
```

The adapter is purely **transport glue**: it converts the dApp SDK's `RequestArgs<DappRpcTypes, M>` calls into `wallet_invokeSnap({ snapId, request: { method: 'cip103_X', params } })` calls, and normalizes the snap's responses back into the SDK's expected types.

No wallet logic, no key material, no network calls — all of that lives in `cc-snap` and `wallet-api`.

---

## Vanilla / no-bundler usage

For dApps that don't use a bundler, a zero-dependency single-file ES module is also published at:

```js
import { createSnapCip103Provider } from '@nodefortress/cip103-snap-adapter/vanilla'

const provider = createSnapCip103Provider()
await provider.connect({ scopes: ['accounts:read', 'transaction:sign'] })
```

This file is independent of `@canton-network/dapp-sdk` — it exposes a simpler functional API directly. Use the typed `SnapAdapter` (above) for full SDK integration.

---

## Compatibility

| Package | Version |
|---|---|
| `@canton-network/dapp-sdk` | `>=1.0.0` |
| `@canton-network/core-types` | `>=1.0.0` |
| `@nodefortress/cc-snap` | `>=0.1.14` |
| MetaMask | Flask, or any Snaps-enabled build |
| Canton ledger API | 3.4.x and 3.5.x (handled by `cc-snap` + `wallet-api`) |

---

## Development

```bash
yarn install
yarn build           # produces dist/index.{js,cjs,d.ts}
yarn typecheck
```

---

## License

Apache-2.0 © nodefortress
