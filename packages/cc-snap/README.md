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

## Security review

The CIP-0103 wallet-connection security review and penetration-testing notes are documented in [../../docs/cip103-security-review-and-penetration-testing.md](../../docs/cip103-security-review-and-penetration-testing.md).
