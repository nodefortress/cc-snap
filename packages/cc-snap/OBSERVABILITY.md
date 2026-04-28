# CIP-0103 Observability Within Snap Constraints

This document describes the observability model used for CIP-0103 request handling in the Snap.

## Goals

Because MetaMask Snaps run in a constrained environment, observability must avoid:

- external telemetry services
- background daemons
- unrestricted filesystem access
- verbose sensitive-data logging

The implementation therefore focuses on **safe, local, deterministic observability**.

## What is captured

For each CIP-0103 request, the Snap now records:

- a generated `requestId`
- requesting `origin`
- requested `method`
- request start timestamp
- request duration in milliseconds
- normalized error code for failures

## Where it goes

### 1. Structured logger output

The Snap emits structured JSON log lines through the existing logger utility:

- `request.started`
- `request.succeeded`
- `request.failed`

These logs avoid request payload contents and avoid private keys, signatures, or message bodies.

### 2. Persistent audit log for sensitive methods

Sensitive CIP-0103 methods are also persisted to the encrypted Snap state audit log:

- `cip103_connect`
- `cip103_getSession`
- `cip103_disconnect`
- `cip103_requestAccounts`
- `cip103_signMessage`
- `cip103_signTransaction`
- `cip103_submitTransaction`
- `cip103_proposeTransaction`

Discovery-only methods such as `cip103_discover` and `cip103_getVersion` are not persisted.

## Why this fits Snap constraints

This design stays within Snap limitations by:

- using only in-process request instrumentation
- persisting only minimal metadata to encrypted Snap state
- avoiding remote telemetry export
- avoiding sensitive request/response body logging
- using deterministic error normalization already present in the CIP-0103 router

## Privacy and security notes

The observability layer intentionally does **not** persist or log:

- private keys
- signatures
- typed data contents
- transaction payload contents
- arbitrary request params

Only high-level metadata needed for debugging and auditing is retained.
