# cc-snap

The MetaMask Snap for the Canton Network. It manages Canton accounts/assets and exposes a CIP-0103 wallet-connection API for dApps.

## CIP-0103 dApp integration

CIP-0103 methods are invoked through MetaMask `wallet_invokeSnap` using the `cip103_` method namespace. Start with:

- [`cip103_discover`](../../docs/cip103-api-reference.md#cip103_discover) to inspect supported methods and scopes.
- [`cip103_connect`](../../docs/cip103-api-reference.md#cip103_connect) to request an origin-scoped session.
- [`cip103_getAccounts`](../../docs/cip103-api-reference.md#cip103_getaccounts) and signing/transaction methods after the user grants the required scopes.

Developer documentation:

- [CIP-0103 Developer Guide](../../docs/cip103-developer-guide.md)
- [CIP-0103 API Reference](../../docs/cip103-api-reference.md)

## Local development against a different (devnet) backend

The snap reads its endpoint configuration from `.env` at **build time**
(values are inlined by `snap.config.ts`), so to target a local devnet:

```bash
cd canton-snap/packages/cc-snap

# 1. Copy the localnet preset (or edit .env directly)
cp .env.localnet.example .env

# 2. Adjust values in .env if your wallet-api uses a different port
#    WALLET_API_BASE=http://localhost:3000
#    NETWORK_NAME="Canton Localnet"
#    PARTY_HINT=devnet

# 3. Rebuild and serve the snap
yarn build       # one-shot
# or
yarn start       # watch mode on http://localhost:8081
```

**Important:** The snap never talks to the Ledger API directly. All
ledger requests go through wallet-api's `/cip103/ledger-api` proxy.
The Ledger API URL is configured on the **wallet-api** side
(`CIP103_LEDGER_API_URL` env var), not in the snap.

In MetaMask Flask, install the snap from `local:http://localhost:8081`
and the dApp will use the configured wallet-api and network name
immediately. The chain ID is intentionally left as `CANTON_CHAIN_ID`, so
when a previously-installed snap rebuilds with new settings, the persisted
network entry is updated in place rather than duplicated.

The full list of overridable build-time env vars is in `.env.example`.

## Security review

The CIP-0103 wallet-connection security review and penetration-testing notes are documented in [../../docs/cip103-security-review-and-penetration-testing.md](../../docs/cip103-security-review-and-penetration-testing.md).
