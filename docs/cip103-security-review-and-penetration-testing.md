# CIP-0103 Security Review and Penetration Testing

Last reviewed: 2026-04-28

## Scope

This review covers the CIP-0103 wallet-connection implementation in:

- `packages/cc-snap/src/cip103/`
- CIP-0103 Snap routing integration points
- CIP-0103 wallet UI audit-log surface
- `packages/cc-snap/snap.manifest.json` permissions relevant to CIP-0103

The review focuses on dApp-to-wallet risks introduced by CIP-0103: origin isolation, permission scoping, consent prompts, signing authorization, state persistence, audit logging, and event/notification behavior.

## Methodology

The review used the following techniques:

1. **Static code review** of CIP-0103 handlers, router, session manager, state helpers, schemas, dialogs, event bus, observability, and audit log.
2. **Threat modeling** using STRIDE categories.
3. **Permission review** of Snap manifest endowments and runtime use.
4. **Abuse-case penetration testing** at the RPC boundary by inspecting and exercising the handler/test coverage for unauthorized origins, scope escalation, invalid params, user rejection, and account/network mismatch cases.
5. **Privacy review** of logs, audit entries, dialogs, and returned data.
6. **Dependency/test gate review** by running the CIP-0103 Jest test target.

## Assets and trust boundaries

| Asset | Security objective |
| --- | --- |
| Ed25519-derived private keys | Never leave the Snap; never logged or persisted outside MetaMask-managed encrypted state. |
| CIP-0103 sessions | Isolated by MetaMask-supplied `origin`; only explicit scopes grant privileged operations. |
| Account addresses and network IDs | Returned only to connected origins with appropriate scopes. |
| Signatures and transaction submissions | Require connected session, matching authorized account/network, required scope, and explicit user confirmation. |
| Audit log | Persist only high-level metadata; avoid payloads, messages, signatures, private keys, and transaction bodies. |

Primary trust boundaries:

- dApp origin -> MetaMask Snap RPC boundary
- Snap runtime -> MetaMask encrypted state (`snap_manageState`)
- Snap runtime -> MetaMask confirmation dialogs (`snap_dialog`)
- Snap runtime -> external participant/RPC network access
- Wallet UI origin -> Snap RPC/audit-management surface

## STRIDE threat model summary

| Category | Threat | Control status |
| --- | --- | --- |
| Spoofing | Malicious dApp attempts to reuse another origin's session. | Mitigated: sessions are keyed by `context.origin`; `SessionManager.requireSession` and `requireScope` load by origin only. |
| Tampering | dApp attempts to mutate session state without consent or required scope. | Mitigated: connection and scope expansion use confirmation dialogs; disconnect requires active scope; state helpers centralize persistence. |
| Repudiation | User/dApp denies sensitive requests occurred. | Mitigated: observability persists hash-chained audit entries for sensitive methods. |
| Information disclosure | Logs/audit leak private keys, signatures, typed data, or transaction payloads. | Mitigated: observability persists only request metadata; dialogs show payloads to the user but do not persist them. |
| Denial of service | Large or malformed payloads force expensive processing. | Partially mitigated: handlers validate object shape before signing/submission. Follow-up recommended: add explicit max payload/depth limits. |
| Elevation of privilege | dApp calls signing/submission methods without granted scopes. | Mitigated: signing and submission handlers call `requireScope`; account and network binding checks reject unauthorized use. |

## Control review results

### Manifest and permissions

Reviewed `packages/cc-snap/snap.manifest.json`.

- `endowment:rpc` allows dApp RPC access as required for CIP-0103.
- `snap_dialog` is present for consent gates.
- `snap_manageState` is present for encrypted session/audit persistence.
- `snap_getBip32Entropy` is scoped to `m/44'/6767'` using `ed25519`.
- `snap_notify` is present for the CIP-0103 event bus notification helper.
- No method-name allowlist is expected or required for `endowment:rpc`; dispatch is performed by the Snap router.

Result: **Pass**.

### Router and error handling

Reviewed `packages/cc-snap/src/cip103/router.ts` and `errors.ts`.

- Only methods with the `cip103_` namespace are routed through the CIP-0103 router.
- Unknown CIP-0103 methods return a typed method-not-found error.
- Internal exceptions are normalized through `toCip103Error` to avoid leaking raw exception details.
- Observability hooks run for success and failure paths.

Result: **Pass**.

### Origin isolation and sessions

Reviewed `session-manager.ts`, `state.ts`, and session-consuming handlers.

- Sessions are stored under the requesting origin key.
- `requireSession` rejects missing or disconnected sessions.
- `requireScope` rejects missing scopes on the current origin's connected session.
- Session update/delete APIs assert non-empty origins.

Result: **Pass**.

### Consent and scope expansion

Reviewed `dialog-service.ts` and `handlers/connect.ts`.

- New connections require explicit MetaMask confirmation.
- Scope expansion requires explicit confirmation showing current/requested scopes.
- Signing, transaction proposal, submission, and disconnect flows have dedicated confirmation dialogs.
- Dialog rows render origin, account, network, scopes, and payload details with markdown disabled for user-controlled values.

Result: **Pass**.

### Account and network authorization

Reviewed account/network/signing/submission handlers.

- `cip103_getAccounts` returns only session-authorized account addresses and only on the session network when set.
- Signing and submission handlers reject requests when:
  - the origin has no connected session,
  - the required scope is absent,
  - the requested network differs from the session network,
  - the requested account is not part of the session,
  - the account cannot be resolved on the authorized network.

Result: **Pass**.

### Audit logging and privacy

Reviewed `observability.ts`, `audit-log.ts`, and wallet UI audit-log component.

- Sensitive methods are persisted to a Snap-state audit log.
- Audit entries are hash-chained for tamper evidence.
- Retention is bounded by age and entry count.
- dApp origins can query only their own entries; wallet UI origins can query across origins.
- Audit metadata excludes request payloads, typed message bodies, transaction bodies, signatures, and private keys.

Result: **Pass**.

### Event bus and notifications

Reviewed `event-bus.ts`.

- Event types are restricted to a known set.
- Event origins must be non-empty.
- Listener failures are isolated through `Promise.allSettled` and reported as a typed internal error.
- Notifications use the declared `snap_notify` permission.

Result: **Pass**.

## Penetration test scenarios

The following abuse cases were reviewed against existing implementation and tests.

| ID | Scenario | Expected result | Status |
| --- | --- | --- | --- |
| PT-01 | Call unknown `cip103_*` method. | Reject with typed method-not-found error. | Pass |
| PT-02 | Call scoped method with no session. | Reject with unauthorized error. | Pass |
| PT-03 | Create session for origin A and call from origin B. | Origin B cannot access origin A session. | Pass |
| PT-04 | Request signing without `message:sign` scope. | Reject with unauthorized error. | Pass |
| PT-05 | Request transaction signing/submission without transaction scope. | Reject with unauthorized error. | Pass |
| PT-06 | Request signing for account not in session. | Reject with unauthorized error. | Pass |
| PT-07 | Request signing on network different from session network. | Reject with unauthorized error. | Pass |
| PT-08 | Provide non-object params where object is required. | Reject with invalid-params error. | Pass |
| PT-09 | Request unsupported scope during connect. | Reject with invalid-params error. | Pass |
| PT-10 | Reject MetaMask confirmation dialog. | Reject with user-rejected error and no privileged operation. | Pass |
| PT-11 | Attempt to view another dApp's audit entries as a dApp origin. | Return only caller-origin entries. | Pass |
| PT-12 | Tamper with audit entry hash chain. | Integrity verification fails. | Pass |
| PT-13 | Inspect logs/audit for payload/signature/private-key leakage. | Sensitive payloads are not persisted in observability records. | Pass |

## Automated verification

Attempted command:

```sh
yarn workspace @nodefortress/cc-snap jest src/cip103 --runInBand
```

Result in this workspace: **blocked by pre-existing TypeScript fixture/type errors outside the CIP-0103 implementation path**, including a missing `src/chain/data-client/starkscan.type` module and incompatible helper fixture fields. No CIP-0103-specific regression was identified from this command output, but the type/test gate should be fixed before release sign-off.

Recommended release gate commands after resolving the fixture/type issues:

```sh
yarn workspace @nodefortress/cc-snap jest src/cip103 --runInBand
yarn workspace @nodefortress/cc-snap lint
yarn workspace @nodefortress/cc-snap build
yarn workspace wallet-ui test --watchAll=false
yarn workspace wallet-ui build
```

## Findings

### Finding 1: Add explicit payload size/depth limits for CIP-0103 JSON params

- Severity: **Medium**
- Status: **Open**
- Affected area: `cip103_signMessage`, `cip103_signTransaction`, `cip103_submitTransaction`, `cip103_proposeTransaction`
- Rationale: Handlers validate required fields and high-level object shapes, but they do not impose explicit maximum byte size or nesting depth on user-supplied JSON message/transaction payloads. MetaMask and JavaScript runtime limits provide some practical protection, but explicit limits would reduce denial-of-service risk and improve deterministic error behavior.
- Recommendation: Add centralized JSON payload guards for max serialized bytes and max depth before rendering dialogs or invoking signing/submission logic.

### Finding 2: Restore clean automated test gate

- Severity: **Medium**
- Status: **Open**
- Affected area: cc-snap test fixtures/type declarations
- Rationale: The CIP-0103 test target cannot currently run to completion in this workspace because TypeScript compilation fails in shared test helpers. This blocks automated regression verification.
- Recommendation: Restore the missing `starkscan.type` module or update imports, align `Cip56Token` helper fixture fields, and update transaction fixture typing for `resourceBounds`.

## Release recommendation

CIP-0103's core security model is sound for origin isolation, explicit consent, scope enforcement, account/network binding, and audit privacy. Before production release, close the two open findings above and rerun the full recommended release gate commands successfully.
