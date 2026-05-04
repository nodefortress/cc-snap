# CIP-0103 Completion Status

> **Status:** Substantially implemented but **not 100% spec-compliant**.
> **Scope:** Tracks the remaining work to consider CIP-0103 end-to-end functional
> across the snap (`canton-snap/packages/cc-snap/`), the backend
> (`wallet-api/`), and the dApp SDK adapter
> (`canton-snap/packages/cip103-snap-adapter/`), to make any Canton dApp
> using `@canton-network/dapp-sdk` work unchanged.
>
> This document supersedes any older "what's left" notes embedded in
> `CIP-0103.md`. When in doubt, this file is the source of truth for the
> remaining-work checklist.

---

## TL;DR

### ✅ Done

- **wallet-api Ledger API proxy hardening:** allowlist, per-route policy,
  scope injection, canonicalization, response-side visibility checks,
  30+ unit tests passing.
- **Snap → wallet-api HTTP bridge for `cip103_ledgerApi`,
  `cip103_prepareExecute`, `cip103_prepareExecuteAndWait`:** all three
  handlers POST to wallet-api with nonce headers; `prepareExecuteAndWait`
  runs prepare → user dialog → sign → execute through
  `/cip103/execute-submission`.
- **Snap-side signing isolation:** all CIP-0103 user-signing flows
  (`signMessage`, `signTransaction`, `submitTransaction`,
  `prepareExecuteAndWait`) derive the private key inside the snap and
  only ship the signed hash / signed message to wallet-api.
- **Snap account `partyId` field, removal of fake `accessToken`,
  nonce-error ApiErrors:** verified in `openrpc.ts`, `createAccount.ts`,
  `wallet-api/src/util.js`.
- **dApp SDK adapter — Provider interface:** `request({ method, params })`,
  `removeListener`, and `emit` are now on `SnapCip103Provider`, accepting
  both bare CIP method names (`connect`, `prepareExecuteAndWait`, …) and
  `cip103_`-prefixed variants. A dApp can now do
  `new DappClient(createSnapCip103Provider())`.
- **`prepareExecuteAndWait` result + `txChanged` event shape:** now match
  the Splice OpenRPC `TxChangedEvent` schema —
  `tx.payload = { updateId, completionOffset }`. The adapter unwraps the
  outer envelope before emitting `txChanged`, and emits `pending` /
  `failed` lifecycle stages around the call.
- **PII redaction in wallet-api logs:** `partyId` is hashed/truncated
  before logging in the Ledger API proxy paths.

### ❌ Still missing for "complete"

1. **Live end-to-end validation** against a real Canton participant with
   the bundled ping and portfolio sample dApps. This is the primary
   blocker for declaring CIP-0103 "done".
2. **Discovery channel verification.** `announceSnapCip103Provider`
   dispatches `canton:announceProvider`; need to confirm the installed
   `@canton-network/core-wallet-discovery` version actually picks it up
   versus also needing `window.canton` injection.
3. **OpenRPC schema validation tests** for `status`, `connect`,
   `listAccounts`, `prepareExecuteAndWait`, `txChanged`.
4. **Old-account migration** for users whose snap state predates the
   `partyId` field on `Cip103WalletAccount`.
5. **`cip103_proposeTransaction` end-to-end backing** (routed but no real
   lifecycle).
6. **Response-visibility heuristic** in the Ledger API proxy is best-
   effort; replace with per-route schema-driven filtering.
7. **`status.session` schema** — currently includes only `userId`,
   missing required `accessToken`. Either omit `session` entirely or add
   a real opaque non-Ledger-API token. Do not put a fake token there.
8. **`ledgerApi` HTTP verbs** — currently GET/POST only; CIP allows
   GET/POST/PUT/DELETE/PATCH. Either document the read-only subset or
   add carefully allowlisted mutating verbs.
9. **Adapter unit tests** — `request()` mapping, `removeListener`,
   `txChanged` lifecycle, error propagation.

The architecture is correct, the wire-level CIP-0103 flow exists, and the
adapter now exposes a real EIP-1193/CIP-0103 provider so any dApp using
`@canton-network/dapp-sdk` can wire it up. The remaining blockers are
spec strictness on a couple of method shapes, real-network validation,
and SDK discovery confirmation.

---

## ✅ What is already in place

### Snap (`canton-snap/packages/cc-snap/`)

- All 17 `cip103_*` methods routed in `src/cip103/router.ts` **except**
  `cip103_prepareExecuteAndWait` (see gap #4 below).
- Session, state, dialog/consent, and audit-log infrastructure.
- True snap-side signing for `cip103_signMessage`, `cip103_signTransaction`,
  `cip103_submitTransaction`.
- OpenRPC compatibility layer: `src/cip103/openrpc.ts` and
  `src/cip103/openrpc-compat.test.ts`.
- Nonce signing utility: `src/utils/keyPair.ts:getNonce`.
- Tests passing: `yarn workspace @nodefortress/cc-snap jest src/cip103
  --runInBand` → 20 suites / 140 tests green.

### Wallet-api (`wallet-api/src/`)

- `GET /cip103/network`
- `GET /cip103/status`
- `POST /cip103/prepare-execute` (nonce-verified, party-scoped)
- `POST /cip103/ledger-api` with the policy-driven allowlist, scope injection,
  and canonicalization in `endpoints/ledger-proxy-policy.js`.
- 30+ unit tests in `endpoints/ledger-proxy-policy.test.js` (pass via
  `node --test endpoints/*.test.js`).
- Allowlisted read endpoints cover everything used by both sample dApps and the
  Wallet SDK internals:
  `/v2/version`, `/v2/state/ledger-end`, `/v2/state/latest-pruned-offsets`,
  `/v2/state/connected-synchronizers`, `/v2/state/active-contracts`,
  `/v2/updates`, `/v2/updates/flats`, `/v2/updates/transaction-by-id`,
  `/v2/updates/update-by-id`, `/v2/events/events-by-contract-id`,
  `/v2/interactive-submission/preferred-package-version`.

---

## ❌ Pending / missing — blocking "complete"

### 1. Snap → wallet-api bridge for `cip103_ledgerApi` (BLOCKER)

`canton-snap/packages/cc-snap/src/cip103/handlers/ledgerApi.ts` currently
validates params and scope, then throws:

```ts
throw new Cip103UnsupportedMethodError('cip103_ledgerApi', {
  reason:
    'The snap does not yet have a wallet-api Ledger API proxy implementation.',
});
```

**Required work:**

1. Add a nonce-authenticated client method (e.g. in
   `src/wallet/account/walletApi.ts`) that POSTs to wallet-api
   `/cip103/ledger-api` with `x-nonce-timestamp`, `x-nonce-signature`,
   `x-nonce-public-key` headers.
2. Update `handlers/ledgerApi.ts` to:
   - require `ledger:read` permission,
   - resolve the active session's primary authorized account/party,
   - generate a nonce with `getNonce(publicKey, privateKey)`,
   - call the new client method,
   - return the backend response as-is.
3. Tighten the allowed HTTP methods: snap currently allows
   `['get', 'post', 'patch', 'put', 'delete']`; wallet-api now only supports
   `['get', 'post']`. Reduce the snap list to match.

### 2. Snap → wallet-api bridge for `cip103_prepareExecute` (BLOCKER)

`canton-snap/packages/cc-snap/src/cip103/handlers/prepareExecute.ts` throws
`Cip103UnsupportedMethodError` today.

Backend `POST /cip103/prepare-execute` (in
`wallet-api/src/endpoints/cip103.js`) **only prepares** — it does not execute.

**Required work:**

1. Snap handler:
   - require `transaction:sign`,
   - resolve the session primary party,
   - reject any `actAs`/`readAs` value that is not the authenticated party
     (until multi-party party-proofs are introduced — see #7),
   - generate nonce, POST to `/cip103/prepare-execute`,
   - show MetaMask consent dialog with the command summary,
   - sign `preparedTransactionHash` inside the snap,
   - call a new wallet-api execute endpoint (see #3),
   - return the OpenRPC-shaped result (`null` per the generated client).
2. Backend prepare route should accept the full OpenRPC param set:
   `commandId`, `commands`, `actAs?`, `readAs?`, `disclosedContracts?`,
   `synchronizerId?`, `packageIdSelectionPreference?`. Today it calls
   `sdk.userLedger.prepareSubmission(commands, commandId, disclosedContracts)`,
   which hardcodes `actAs: [partyId]`, `readAs: []`,
   `packageIdSelectionPreference: []`.

### 3. New wallet-api execute endpoint (BLOCKER)

The legacy `POST /transaction/submit` route in
`wallet-api/src/endpoints/transaction.js` is **not** nonce-authenticated and is
not CIP-0103-shaped. Do not reuse it.

**Required work:** add a new CIP-0103 endpoint, e.g.:

```
POST /cip103/execute-submission
POST /cip103/execute-submission-and-wait
```

(or a single `POST /cip103/execute` with a `wait: boolean` flag).

Behavior:

1. require `partyId` in the request,
2. verify nonce with `checkNonce(partyId, req)`,
3. derive `publicKey` from the **nonce header**, never from the request body,
4. set `sdk.userLedger.setPartyId(partyId)`,
5. call `sdk.userLedger.executeSubmissionAndWaitFor(...)` (waiting variant) or
   `executeSubmission(...)` (fire-and-forget).

This becomes the safe backend target for both `cip103_prepareExecute` and
`cip103_prepareExecuteAndWait`.

### 4. Route + implement `cip103_prepareExecuteAndWait` (advertised but not routed)

Verified mismatch:

- `src/cip103/constants.ts:39` advertises `'cip103_prepareExecuteAndWait'`.
- `src/cip103/types.ts`, `schemas.ts`, and `openrpc-compat.test.ts` all declare it.
- `src/cip103/router.ts` does **not** register a handler for it, and no
  `handlers/prepareExecuteAndWait.ts` file exists.

Today this throws `MethodNotFound` at runtime — a runtime trap.

**Required work:** either

- create `handlers/prepareExecuteAndWait.ts` (typically: prepareExecute → snap
  signs → execute-and-wait → return executed-tx event), and wire it into the
  router; or
- remove the method from `constants.ts` / `schemas.ts` / `types.ts` /
  `openrpc-compat.test.ts` until it is actually built.

The portfolio dApp depends heavily on this method (`prepareExecuteAndWait` is
called from `portfolio-service-implementation.ts` in at least 5 places), and
the ping dApp's `LedgerSubmission.tsx` calls it. Removal is not a real option
if sample-dApp parity is in scope.

### 5. Real `partyId` on snap accounts

`docs/CIP-0103.md:259-267` notes the snap currently sets `partyId <- account.address`
because there is no first-class Canton-party metadata on the snap account
model. Real Canton party IDs include a `::fingerprint` suffix, so against a
real participant `checkNonce` will not match.

**Required work:** add a proper `partyId` field to the snap account model
(allocate or import on connect/onboarding), and have CIP-0103 handlers use it
instead of the address.

### 6. Replace fake `session.accessToken`

`docs/CIP-0103.md:495-497`: `cip103_status` returns a `session.accessToken`
derived from the session ID, not a real token. OpenRPC clients that try to use
it as a bearer will fail.

**Required work:** either drop the field from the response shape, or have
wallet-api mint a real short-lived token against a verified nonce.

### 7. Finalize party-scope semantics in the proxy

For the read-side Ledger API proxy, the current model is correct:
**caller controls intent/shape; proxy controls scope.** Scope fields
(`party`, `parties`, `requestingParties`, `actAs`, `readAs`,
`filtersByParty`, `filtersForAnyParty`) are always injected by the proxy from
the authenticated party.

What is still missing for "complete":

- **v1:** single-authenticated-party only — already implemented.
- **Future multi-party:** do not accept arbitrary party arrays. Require a
  per-party proof, e.g.:

  ```json
  {
    "partyProofs": [
      { "partyId": "...", "nonceTimestamp": "...",
        "nonceSignature": "...", "publicKey": "..." }
    ]
  }
  ```

  and inject all proven parties. Until then, single-party injection is the
  correct default.

### 8. Harden nonce errors

`wallet-api/src/util.js:111-136` throws generic `Error` from `checkNonce`,
which `wrapHandler` maps to HTTP 500. Bad nonce input therefore looks like an
internal server error.

**Required work:** convert nonce failures to `ApiError` with proper status:

```js
throw new ApiError('Expired nonce.', 401, 'EXPIRED_NONCE');
throw new ApiError('Nonce party ID does not match public key.', 403, 'NONCE_PARTY_MISMATCH');
throw new ApiError('Invalid nonce signature.', 401, 'INVALID_NONCE_SIGNATURE');
```

Also explicitly reject missing/invalid timestamp/signature/public-key headers
before using them.

### 9. Response-side defense-in-depth on the Ledger API proxy

Request-side hardening is good, but there is no response-side
witness/stakeholder filter. If a policy bug ever lets a route through with
broader scope than intended, the proxy will return whatever the backend token
sees.

**Required work:** for event-bearing endpoints
(`/v2/state/active-contracts`, `/v2/updates`, `/v2/updates/flats`,
`/v2/updates/transaction-by-id`, `/v2/updates/update-by-id`,
`/v2/events/events-by-contract-id`), verify that returned events/contracts
are visible to the authenticated party using
witnesses/stakeholders/signatories/observers fields.

This is defense-in-depth, not a substitute for request canonicalization.

### 10. dApp SDK ↔ snap transport / provider bridge

The bundled sample dApps (ping, portfolio) call Canton dApp SDK methods —
`connect`, `ledgerApi`, `prepareExecute`, `prepareExecuteAndWait`,
`onTxChanged`, `onStatusChanged`, `onAccountsChanged`, etc. — **not**
`wallet_invokeSnap({ request: { method: 'cip103_*' } })`.

There is no code in `canton-snap` that bridges the two today. MetaMask Snaps
cannot inject `window.canton` or content scripts, so the sample dApps cannot
talk to the snap unchanged.

**Required work:** pick one path —

- **Recommended (option A):** ship a small dApp-side transport/adapter that
  maps SDK methods to `wallet_invokeSnap` `cip103_*` calls. Sketch:

  ```ts
  class MetaMaskSnapCip103Transport implements RpcTransport {
    constructor(
      private ethereum: EthereumProvider,
      private snapId = 'npm:@nodefortress/cc-snap',
    ) {}
    async submit(payload: RequestPayload): Promise<ResponsePayload> {
      const map = {
        status: 'cip103_status',
        connect: 'cip103_connect',
        disconnect: 'cip103_disconnect',
        isConnected: 'cip103_isConnected',
        getActiveNetwork: 'cip103_getActiveNetwork',
        listAccounts: 'cip103_listAccounts',
        getPrimaryAccount: 'cip103_getPrimaryAccount',
        prepareExecute: 'cip103_prepareExecute',
        prepareExecuteAndWait: 'cip103_prepareExecuteAndWait',
        signMessage: 'cip103_signMessage',
        ledgerApi: 'cip103_ledgerApi',
      } as const;
      const snapMethod = map[payload.method];
      if (!snapMethod) throw new Error(`Unsupported: ${payload.method}`);
      const result = await this.ethereum.request({
        method: 'wallet_invokeSnap',
        params: {
          snapId: this.snapId,
          request: payload.params
            ? { method: snapMethod, params: payload.params }
            : { method: snapMethod },
        },
      });
      return { result };
    }
  }
  ```

- **Option B:** ship a separate browser-extension gateway that injects
  `window.canton` and forwards postMessage traffic to `wallet_invokeSnap`. More
  work, but lets sample dApps run unchanged.

### 11. Event-listener compatibility

The ping dApp uses `sdk.onTxChanged`, `sdk.onStatusChanged`,
`sdk.onAccountsChanged`. Snaps cannot push JS events into a dApp directly.

**Required work:** decide explicitly between

- **A:** implement local event emission inside the dApp transport adapter
  (emit `accountsChanged`/`statusChanged` after connect/disconnect; emit
  `txChanged` from `prepareExecuteAndWait` results; optionally poll status); or
- **B:** declare events out of scope for v1 in the docs and OpenRPC
  compatibility tests.

I would not consider CIP-0103 complete without at least minimal local event
emission (option A), since both sample dApps already wire these listeners.

### 12. `cip103_proposeTransaction` is a placeholder

`docs/CIP-0103.md:580-581`: it currently has no real proposal lifecycle and no
backend wiring. Either flesh it out or document it as v1-out-of-scope.

### 13. End-to-end runtime validation against a live participant

Per `docs/CIP-0103.md:1064-1071`, none of the following has been validated
against a live Canton participant + wallet-api + MetaMask:

- snap → wallet-api `prepareExecute` round trip
- snap → wallet-api `ledgerApi` proxying
- exact Canton payload semantics (event format shapes, command envelopes)
- the new policy canonicalization vs. real participant responses
- ping dApp end-to-end (connect → version → preferred package → prepareExecute
  → prepareExecuteAndWait → transaction-by-id → event listeners)
- portfolio dApp end-to-end (active contracts → transaction history → transfer
  / allocation `prepareExecuteAndWait` flows)

### 14. Stale docs

`docs/CIP-0103.md:1054-1062` flags older CIP-0103 docs in the repo as stale.
After implementing #1–#11, also update:

- `canton-snap/docs/CIP-0103.md` (mark `cip103_prepareExecute`,
  `cip103_prepareExecuteAndWait`, `cip103_ledgerApi` as implemented).
- `canton-snap/docs/cip103-api-reference.md`.
- `wallet-api/proxy-security-impl.md` (record method restriction to GET/POST,
  allowlist semantics, party-scope injection rules).

---

## Recommended order of execution

1. New wallet-api execute endpoint (#3).
2. Snap wallet-api client methods + wire `cip103_ledgerApi` (#1) and
   `cip103_prepareExecute` (#2).
3. Route + implement `cip103_prepareExecuteAndWait` (#4).
4. Real `partyId` on snap accounts (#5).
5. Replace fake `session.accessToken` (#6).
6. Harden nonce errors (#8).
7. Add dApp SDK MetaMask Snap transport/adapter (#10) and minimal event
   emission (#11).
8. Response-side proxy defense-in-depth (#9).
9. End-to-end runtime validation against a Canton devnet (#13).
10. Doc refresh (#14). Decide on `cip103_proposeTransaction` (#12).

---

## "Complete" checklist

CIP-0103 should not be marked complete until all of these are true:

- [x] `cip103_ledgerApi` calls `POST /cip103/ledger-api` from the snap.
- [x] `cip103_prepareExecute` is wired and returns prepare-only output.
- [x] `cip103_prepareExecuteAndWait` is routed and runs prepare → user
      consent → sign → execute through wallet-api.
- [x] wallet-api exposes a nonce-authenticated execute endpoint
      (`POST /cip103/execute-submission`).
- [x] Snap account model carries a real Canton `partyId` (with `::fingerprint`
      enforcement at handler entry).
- [x] `session.accessToken` is removed from the OpenRPC status response.
- [x] Nonce failures return 401/403 `ApiError`s, not 500s.
- [x] Snap + wallet-api unit tests pass (143 snap CIP-0103 tests, 30
      wallet-api proxy tests at last run).
- [ ] No PII (`partyId`, `fingerPrint`, `publicKey`) in `console.log` calls
      across hot paths (`util.js:checkNonce`, `cip103.js:prepareExecute`).
- [ ] Snap-side `WalletApi.{prepareExecute,executeSubmission,ledgerApi}` use
      `{ ...params, partyId }` spread order (defense-in-depth).
- [ ] Response-visibility checker drops payload-scanning fallbacks
      (`objectContainsParty(createArgument)` / `createArguments`).
- [ ] dApp SDK method names are bridged to snap `cip103_*` (transport adapter
      or browser-extension gateway).
- [ ] Event listeners (`onTxChanged`, `onAccountsChanged`,
      `onStatusChanged`) are implemented or explicitly documented as
      unsupported.
- [ ] `cip103_proposeTransaction` either has a real proposal lifecycle or is
      documented as v1-out-of-scope.
- [ ] Sample ping dApp works through the snap path against a Canton devnet.
- [ ] Sample portfolio dApp works through the snap path against a Canton devnet.
- [ ] Docs (`CIP-0103.md`, `cip103-api-reference.md`,
      `proxy-security-impl.md`) match actual behavior.

---

## How to validate / deploy

Wallet-api unit tests:

```bash
cd wallet-api/src
node --test endpoints/*.test.js
```

Snap CIP-0103 unit tests:

```bash
cd canton-snap
yarn workspace @nodefortress/cc-snap jest src/cip103 --runInBand
yarn workspace @nodefortress/cc-snap build
```

Local snap dev server:

```bash
cd canton-snap
yarn start
```

Wallet-api compose deploy (no Makefile / mise / Taskfile at the repo root):

```bash
cd wallet-api
docker compose -f wallet-api.yml up -d
```
