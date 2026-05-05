// Copyright (c) 2025-2026 nodefortress. All rights reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * Backwards-compatibility shim.
 *
 * The zero-dependency adapter was moved to ./vanilla/cip103-snap-adapter.js
 * when this package was repackaged for npm publication. This file re-exports
 * everything so existing copy-paste consumers still work.
 *
 * For new projects:
 *   - Bundler-based dApps: `import { SnapAdapter } from '@nodefortress/cip103-snap-adapter'`
 *   - No-bundler dApps:   `import { createSnapCip103Provider } from '@nodefortress/cip103-snap-adapter/vanilla'`
 */

export * from './vanilla/cip103-snap-adapter.js';
