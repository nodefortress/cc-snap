/**
 * CIP-0103 MetaMask Snap → dApp SDK Adapter
 *
 * Bridges the @canton-network/dapp-sdk provider interface to the cc-snap's
 * CIP-0103 methods via MetaMask's wallet_invokeSnap.
 *
 * Usage (simplest — drop-in for any Canton dApp):
 *
 *   import { createSnapCip103Provider } from './cip103-snap-adapter.js';
 *
 *   const provider = createSnapCip103Provider();
 *   await provider.connect({ scopes: ['accounts:read', 'transaction:sign'] });
 *   const accounts = await provider.listAccounts();
 *   const tx = await provider.prepareExecuteAndWait({ commands: { ... } });
 *   provider.on('txChanged', (event) => console.log(event));
 *
 * Or announce it so the dApp SDK discovers it automatically:
 *
 *   import { announceSnapCip103Provider } from './cip103-snap-adapter.js';
 *   announceSnapCip103Provider();
 *
 * Then in the dApp:
 *
 *   import * as sdk from '@canton-network/dapp-sdk';
 *   const provider = await sdk.connect();  // picks up the announced provider
 *
 * Requirements:
 *   - MetaMask (Flask or Snaps-compatible) injected as window.ethereum
 *   - cc-snap installed (the adapter will attempt to install it if missing)
 *
 * No build step required. Works as ES module or <script type="module">.
 */

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const DEFAULT_SNAP_ID = 'npm:@nodefortress/cc-snap';
const DEFAULT_SNAP_VERSION = '*';
const LOCAL_SNAP_ID = 'local:http://localhost:8081';

// ---------------------------------------------------------------------------
// Tiny EventEmitter (no dependencies)
// ---------------------------------------------------------------------------

class Emitter {
  constructor() {
    /** @type {Map<string, Set<Function>>} */
    this._listeners = new Map();
  }

  /**
   * Register a listener for an event.
   *
   * @param {string} event
   * @param {Function} fn
   * @returns {() => void} Unsubscribe function.
   */
  on(event, fn) {
    if (!this._listeners.has(event)) this._listeners.set(event, new Set());
    this._listeners.get(event).add(fn);
    return () => this.off(event, fn);
  }

  /**
   * Remove a listener.
   *
   * @param {string} event
   * @param {Function} fn
   */
  off(event, fn) {
    this._listeners.get(event)?.delete(fn);
  }

  /**
   * Emit an event to all registered listeners.
   *
   * @param {string} event
   * @param  {...any} args
   */
  emit(event, ...args) {
    for (const fn of this._listeners.get(event) ?? []) {
      try {
        fn(...args);
      } catch (e) {
        console.error(`[cip103-snap-adapter] listener error on "${event}":`, e);
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Core: invokeSnap helper
// ---------------------------------------------------------------------------

/**
 * Call a cip103_* method on the snap via wallet_invokeSnap.
 *
 * @param {object} ethereum  - The MetaMask provider (window.ethereum).
 * @param {string} snapId    - The snap ID.
 * @param {string} method    - The cip103_* method name.
 * @param {object} [params]  - Optional params object.
 * @returns {Promise<any>}
 */
async function invokeSnap(ethereum, snapId, method, params) {
  return ethereum.request({
    method: 'wallet_invokeSnap',
    params: {
      snapId,
      request: params != null ? { method, params } : { method },
    },
  });
}

// ---------------------------------------------------------------------------
// Snap installation helper
// ---------------------------------------------------------------------------

/**
 * Ensure the snap is installed. If not, request installation.
 *
 * @param {object} ethereum
 * @param {string} snapId
 * @param {string} snapVersion
 * @returns {Promise<boolean>} true if installed.
 */
async function ensureSnapInstalled(ethereum, snapId, snapVersion) {
  try {
    const snaps = await ethereum.request({ method: 'wallet_getSnaps' });
    if (snaps[snapId]) return true;
  } catch {
    // wallet_getSnaps not supported — try installing anyway
  }

  try {
    await ethereum.request({
      method: 'wallet_requestSnaps',
      params: { [snapId]: { version: snapVersion } },
    });
    return true;
  } catch (e) {
    console.error('[cip103-snap-adapter] snap installation failed:', e);
    return false;
  }
}

// ---------------------------------------------------------------------------
// Status polling (drives event emission)
// ---------------------------------------------------------------------------

const DEFAULT_POLL_INTERVAL_MS = 5000;

/**
 * @param {SnapCip103Provider} provider
 * @param {number} intervalMs
 * @returns {{ stop: () => void }}
 */
function startStatusPoller(provider, intervalMs) {
  let running = true;
  let lastStatusJson = null;
  let lastAccountsJson = null;

  const poll = async () => {
    while (running) {
      try {
        // Status
        const status = await provider.status();
        const statusJson = JSON.stringify(status);
        if (lastStatusJson !== null && statusJson !== lastStatusJson) {
          provider._emitter.emit('statusChanged', status);

          // Derive connection changes
          const prev = JSON.parse(lastStatusJson);
          const nowConn = status?.connection?.isConnected;
          const prevConn = prev?.connection?.isConnected;
          if (nowConn !== prevConn) {
            provider._emitter.emit(
              nowConn ? 'connected' : 'disconnected',
              status,
            );
          }
        }
        lastStatusJson = statusJson;

        // Accounts
        const accountsResult = await provider.listAccounts();
        const accounts = accountsResult?.accounts ?? accountsResult ?? [];
        const accountsJson = JSON.stringify(accounts);
        if (
          lastAccountsJson !== null &&
          accountsJson !== lastAccountsJson
        ) {
          provider._emitter.emit('accountsChanged', accounts);
        }
        lastAccountsJson = accountsJson;
      } catch {
        // Swallow polling errors — the dApp will see errors when it calls
        // methods directly.
      }

      await new Promise((r) => setTimeout(r, intervalMs));
    }
  };

  poll();

  return {
    stop() {
      running = false;
    },
  };
}

// ---------------------------------------------------------------------------
// SnapCip103Provider
// ---------------------------------------------------------------------------

/**
 * @typedef {object} SnapCip103ProviderOptions
 * @property {object}  [ethereum]     - MetaMask provider. Defaults to window.ethereum.
 * @property {string}  [snapId]       - Snap ID. Defaults to npm:@nodefortress/cc-snap.
 * @property {string}  [snapVersion]  - Required snap version. Defaults to *.
 * @property {boolean} [autoInstall]  - Auto-install the snap if missing. Defaults to true.
 * @property {boolean} [autoEvents]   - Start status/account polling for events. Defaults to true.
 * @property {number}  [pollInterval] - Polling interval in ms. Defaults to 5000.
 */

class SnapCip103Provider {
  /**
   * @param {SnapCip103ProviderOptions} [options]
   */
  constructor(options = {}) {
    this._ethereum = options.ethereum ?? null;
    this._snapId = options.snapId ?? DEFAULT_SNAP_ID;
    this._snapVersion = options.snapVersion ?? DEFAULT_SNAP_VERSION;
    this._autoInstall = options.autoInstall !== false;
    this._autoEvents = options.autoEvents !== false;
    this._pollInterval = options.pollInterval ?? DEFAULT_POLL_INTERVAL_MS;
    this._emitter = new Emitter();
    this._poller = null;
    this._installed = false;
  }

  // -----------------------------------------------------------------------
  // Internal
  // -----------------------------------------------------------------------

  /** @returns {object} */
  _getEthereum() {
    if (this._ethereum) return this._ethereum;
    if (typeof window !== 'undefined' && window.ethereum) {
      this._ethereum = window.ethereum;
      return this._ethereum;
    }
    throw new Error(
      '[cip103-snap-adapter] MetaMask provider not found. ' +
        'Pass { ethereum } in options or ensure window.ethereum exists.',
    );
  }

  /**
   * Call a snap method, ensuring installation first.
   *
   * @param {string} method
   * @param {object} [params]
   * @returns {Promise<any>}
   */
  async _call(method, params) {
    const ethereum = this._getEthereum();

    if (!this._installed && this._autoInstall) {
      this._installed = await ensureSnapInstalled(
        ethereum,
        this._snapId,
        this._snapVersion,
      );
      if (!this._installed) {
        throw new Error(
          '[cip103-snap-adapter] Snap not installed and installation was declined.',
        );
      }
    }

    return invokeSnap(ethereum, this._snapId, method, params);
  }

  // -----------------------------------------------------------------------
  // Event emitter interface (matches dApp SDK expectations)
  // -----------------------------------------------------------------------

  /**
   * Register an event listener.
   *
   * Supported events:
   * - `statusChanged`   — fires when status() result changes
   * - `accountsChanged` — fires when listAccounts() result changes
   * - `txChanged`       — fires after prepareExecuteAndWait completes
   * - `connected`       — fires when connection.isConnected becomes true
   * - `disconnected`    — fires when connection.isConnected becomes false
   *
   * @param {string} event
   * @param {Function} fn
   * @returns {() => void} Unsubscribe function.
   */
  on(event, fn) {
    // Lazily start the poller on first event subscription
    if (
      this._autoEvents &&
      !this._poller &&
      ['statusChanged', 'accountsChanged', 'connected', 'disconnected'].includes(event)
    ) {
      this._poller = startStatusPoller(this, this._pollInterval);
    }
    return this._emitter.on(event, fn);
  }

  /**
   * Convenience aliases matching Canton dApp SDK naming.
   *
   * @param {Function} fn
   * @returns {() => void}
   */
  onStatusChanged(fn) {
    return this.on('statusChanged', fn);
  }

  onAccountsChanged(fn) {
    return this.on('accountsChanged', fn);
  }

  onTxChanged(fn) {
    return this.on('txChanged', fn);
  }

  /**
   * Remove a listener.
   *
   * @param {string} event
   * @param {Function} fn
   */
  off(event, fn) {
    this._emitter.off(event, fn);
  }

  // -----------------------------------------------------------------------
  // EIP-1193 / CIP-0103 Provider interface
  //
  // The Splice dApp SDK (`@canton-network/dapp-sdk`) drives every call
  // through `provider.request({ method, params })`, and registers/removes
  // listeners through `.on(event, fn)` / `.removeListener(event, fn)`.
  // The interface below makes this class a drop-in `Provider` so a dApp
  // can do:
  //
  //   import { DappClient } from '@canton-network/dapp-sdk';
  //   const client = new DappClient(createSnapCip103Provider());
  //
  // without any extra glue.
  //
  // `request()` accepts both bare CIP method names (`connect`, `status`,
  // `prepareExecuteAndWait`, ...) and `cip103_`-prefixed variants. Any
  // unknown method is forwarded as-is to the snap so that future snap-side
  // additions remain reachable without changing the adapter.
  // -----------------------------------------------------------------------

  /**
   * EIP-1193/CIP-0103 request entrypoint.
   *
   * @param {{ method: string, params?: any }} args
   * @returns {Promise<any>}
   */
  async request(args) {
    if (
      !args ||
      typeof args !== 'object' ||
      typeof args.method !== 'string'
    ) {
      throw new Error(
        '[cip103-snap-adapter] request({ method, params }) requires a string method.',
      );
    }

    const { method, params } = args;

    // Map the bare CIP-0103 method names that the dApp SDK uses onto the
    // typed adapter methods. This keeps a single source of truth (the
    // typed methods below) and ensures `request()` and direct calls
    // produce identical behaviour, including `txChanged` emission for
    // `prepareExecuteAndWait`.
    switch (method) {
      case 'discover':
      case 'cip103_discover':
        return this.discover();
      case 'getVersion':
      case 'cip103_getVersion':
        return this.getVersion();
      case 'connect':
      case 'cip103_connect':
        return this.connect(params);
      case 'disconnect':
      case 'cip103_disconnect':
        return this.disconnect();
      case 'isConnected':
      case 'cip103_isConnected':
        return this.isConnected();
      case 'status':
      case 'cip103_status':
        return this.status();
      case 'getActiveNetwork':
      case 'cip103_getActiveNetwork':
        return this.getActiveNetwork();
      case 'getNetwork':
      case 'cip103_getNetwork':
        return this.getNetwork();
      case 'listAccounts':
      case 'cip103_listAccounts':
        return this.listAccounts();
      case 'getAccounts':
      case 'cip103_getAccounts':
        return this.getAccounts();
      case 'getPrimaryAccount':
      case 'cip103_getPrimaryAccount':
        return this.getPrimaryAccount();
      case 'requestAccounts':
      case 'cip103_requestAccounts':
        return this.requestAccounts(params);
      case 'signMessage':
      case 'cip103_signMessage':
        return this.signMessage(params);
      case 'prepareExecute':
      case 'cip103_prepareExecute':
        return this.prepareExecute(params);
      case 'prepareExecuteAndWait':
      case 'cip103_prepareExecuteAndWait':
        return this.prepareExecuteAndWait(params);
      case 'ledgerApi':
      case 'cip103_ledgerApi':
        return this.ledgerApi(params);
      case 'signTransaction':
      case 'cip103_signTransaction':
        return this.signTransaction(params);
      case 'submitTransaction':
      case 'cip103_submitTransaction':
        return this.submitTransaction(params);
      case 'proposeTransaction':
      case 'cip103_proposeTransaction':
        return this.proposeTransaction(params);
      default: {
        // Forward unknown methods directly. If the caller passed a bare
        // name we don't recognise, normalise to the `cip103_` namespace
        // so the snap router can match it.
        const snapMethod = method.startsWith('cip103_')
          ? method
          : `cip103_${method}`;
        return this._call(snapMethod, params);
      }
    }
  }

  /**
   * Remove a listener using the dApp SDK provider naming.
   * Mirrors `off()` but returns `this` for EIP-1193 chainability.
   *
   * @param {string} event
   * @param {Function} fn
   * @returns {SnapCip103Provider}
   */
  removeListener(event, fn) {
    this._emitter.off(event, fn);
    return this;
  }

  /**
   * Public emit, matching the EIP-1193 Provider interface. Most callers
   * should not need this — the adapter emits internally — but the SDK's
   * Provider type declares it, so we expose it.
   *
   * @param {string} event
   * @param {...any} args
   * @returns {boolean} true if any listener was registered.
   */
  emit(event, ...args) {
    const had = (this._emitter._listeners.get(event)?.size ?? 0) > 0;
    this._emitter.emit(event, ...args);
    return had;
  }

  /**
   * Stop the background poller and clear all listeners.
   */
  destroy() {
    if (this._poller) {
      this._poller.stop();
      this._poller = null;
    }
    this._emitter._listeners.clear();
  }

  // -----------------------------------------------------------------------
  // CIP-0103 provider methods (match dApp SDK naming)
  // -----------------------------------------------------------------------

  /**
   * Discover supported methods and scopes.
   *
   * @returns {Promise<{ protocol: string, version: string, methods: string[], scopes: string[] }>}
   */
  async discover() {
    return this._call('cip103_discover');
  }

  /**
   * Get the CIP-0103 protocol version.
   *
   * @returns {Promise<{ version: string }>}
   */
  async getVersion() {
    return this._call('cip103_getVersion');
  }

  /**
   * Connect to the snap with requested scopes.
   *
   * @param {object} [params]
   * @param {string[]} [params.scopes]
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ session: object }>}
   */
  async connect(params) {
    const result = await this._call('cip103_connect', params);
    this._emitter.emit('connected', result);
    this._emitter.emit('statusChanged', await this.status());
    return result;
  }

  /**
   * Check whether a session exists for this origin.
   *
   * @returns {Promise<{ isConnected: boolean }>}
   */
  async isConnected() {
    return this._call('cip103_isConnected');
  }

  /**
   * Get the current session, or null.
   *
   * @returns {Promise<{ session: object | null }>}
   */
  async getSession() {
    return this._call('cip103_getSession');
  }

  /**
   * Get full provider status (connection, network, session).
   *
   * @returns {Promise<object>}
   */
  async status() {
    return this._call('cip103_status');
  }

  /**
   * Disconnect the current session.
   *
   * @returns {Promise<null>}
   */
  async disconnect() {
    const result = await this._call('cip103_disconnect');
    this._emitter.emit('disconnected', result);
    this._emitter.emit('statusChanged', await this.status().catch(() => null));
    return result;
  }

  /**
   * Get the active network.
   *
   * @returns {Promise<{ networkId: string, ledgerApi?: string }>}
   */
  async getNetwork() {
    return this._call('cip103_getNetwork');
  }

  /**
   * Alias: getActiveNetwork (matches dApp SDK naming).
   *
   * @returns {Promise<{ networkId: string, ledgerApi?: string }>}
   */
  async getActiveNetwork() {
    return this._call('cip103_getActiveNetwork');
  }

  /**
   * Get authorized accounts for this origin.
   *
   * @returns {Promise<object[]>}
   */
  async getAccounts() {
    return this._call('cip103_getAccounts');
  }

  /**
   * Alias: listAccounts (matches dApp SDK naming).
   *
   * @returns {Promise<object[]>}
   */
  async listAccounts() {
    return this._call('cip103_listAccounts');
  }

  /**
   * Get the primary account for this session.
   *
   * @returns {Promise<object>}
   */
  async getPrimaryAccount() {
    return this._call('cip103_getPrimaryAccount');
  }

  /**
   * Request accounts with optional scope expansion.
   *
   * @param {object} [params]
   * @param {string[]} [params.scopes]
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ accounts: object[], session?: object }>}
   */
  async requestAccounts(params) {
    const result = await this._call('cip103_requestAccounts', params);
    this._emitter.emit('accountsChanged', result?.accounts ?? []);
    return result;
  }

  // -----------------------------------------------------------------------
  // Signing
  // -----------------------------------------------------------------------

  /**
   * Sign a message.
   *
   * @param {object} params
   * @param {string} [params.accountAddress]
   * @param {*}      params.message
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ signature: string }>}
   */
  async signMessage(params) {
    return this._call('cip103_signMessage', params);
  }

  /**
   * Sign a transaction.
   *
   * @param {object} params
   * @param {string} params.accountAddress
   * @param {object} params.transaction
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ signature: string }>}
   */
  async signTransaction(params) {
    return this._call('cip103_signTransaction', params);
  }

  // -----------------------------------------------------------------------
  // Transaction lifecycle
  // -----------------------------------------------------------------------

  /**
   * Submit a transaction.
   *
   * @param {object} params
   * @param {string} params.accountAddress
   * @param {object} params.transaction
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ transactionHash: string }>}
   */
  async submitTransaction(params) {
    return this._call('cip103_submitTransaction', params);
  }

  /**
   * Propose a transaction for review.
   *
   * @param {object} params
   * @param {string} params.accountAddress
   * @param {object} params.transaction
   * @param {string} [params.networkChainId]
   * @returns {Promise<{ proposalId: string, status: string }>}
   */
  async proposeTransaction(params) {
    return this._call('cip103_proposeTransaction', params);
  }

  /**
   * Prepare a Daml command submission (prepare only — returns unsigned).
   *
   * The snap calls wallet-api `/cip103/prepare-execute`, which runs
   * `sdk.userLedger.prepareSubmission(...)` and returns the prepared
   * transaction + hash for the dApp to inspect or co-sign.
   *
   * @param {object} params
   * @param {object} params.commands        - Daml command object.
   * @param {string[]} [params.actAs]       - Parties to act as (must be the authenticated party).
   * @param {string[]} [params.readAs]      - Parties to read as.
   * @param {object[]} [params.disclosedContracts]
   * @param {string} [params.commandId]
   * @param {string} [params.synchronizerId]
   * @param {string} [params.packageIdSelectionPreference]
   * @returns {Promise<object>} PrepareExecuteResult with preparedTx, commandId, etc.
   */
  async prepareExecute(params) {
    return this._call('cip103_prepareExecute', params);
  }

  /**
   * Prepare, sign, and submit a Daml command — wait for the result.
   *
   * This is the most common dApp submission path. The snap:
   * 1. Calls wallet-api prepareExecute
   * 2. Shows a MetaMask approval dialog
   * 3. Signs the preparedTransactionHash with the snap-held key
   * 4. Calls wallet-api executeSubmission
   * 5. Returns { tx: { status, commandId, updateId, offset, payload } }
   *
   * After completion, emits a `txChanged` event with the result.
   *
   * @param {object} params
   * @param {object} params.commands
   * @param {string[]} [params.actAs]
   * @param {string[]} [params.readAs]
   * @param {object[]} [params.disclosedContracts]
   * @param {string} [params.commandId]
   * @param {string} [params.synchronizerId]
   * @param {string} [params.packageIdSelectionPreference]
   * @returns {Promise<{ tx: { status: 'executed', commandId: string, payload: { updateId: string, completionOffset: number } } }>}
   */
  async prepareExecuteAndWait(params) {
    const commandId =
      params && typeof params === 'object' && typeof params.commandId === 'string'
        ? params.commandId
        : undefined;

    // Emit the `pending` lifecycle event so dApps subscribed to `txChanged`
    // see the same lifecycle stages defined in the CIP-0103 / Splice
    // OpenRPC `TxChangedEvent` schema.
    if (commandId) {
      this._emitter.emit('txChanged', { status: 'pending', commandId });
    }

    try {
      const result = await this._call('cip103_prepareExecuteAndWait', params);
      // Per OpenRPC, the `txChanged` payload IS the `tx` object — not the
      // outer `{ tx }` envelope returned by the snap RPC. Unwrap before
      // emitting so dApp SDK consumers get a schema-conformant event.
      const txEvent = result && typeof result === 'object' && result.tx
        ? result.tx
        : result;
      this._emitter.emit('txChanged', txEvent);
      return result;
    } catch (error) {
      if (commandId) {
        this._emitter.emit('txChanged', { status: 'failed', commandId });
      }
      throw error;
    }
  }

  // -----------------------------------------------------------------------
  // Ledger API proxy
  // -----------------------------------------------------------------------

  /**
   * Proxy a Ledger JSON API request through the snap → wallet-api.
   *
   * The snap authenticates via nonce, and wallet-api applies policy-driven
   * scope injection (party scoping, canonicalization) before forwarding to
   * the Canton participant.
   *
   * @param {object} params
   * @param {'get'|'post'} params.requestMethod
   * @param {string} params.resource - Ledger API path (e.g. '/v2/state/active-contracts').
   * @param {object} [params.body]   - Request body for POST requests.
   * @param {object} [params.query]  - Query parameters.
   * @param {object} [params.path]   - Path parameters (template substitution).
   * @returns {Promise<object>}
   */
  async ledgerApi(params) {
    return this._call('cip103_ledgerApi', params);
  }

  // -----------------------------------------------------------------------
  // Convenience: Ledger API shortcuts
  // -----------------------------------------------------------------------

  /**
   * GET /v2/version — Canton participant version.
   *
   * @returns {Promise<object>}
   */
  async ledgerVersion() {
    return this.ledgerApi({ requestMethod: 'get', resource: '/v2/version' });
  }

  /**
   * GET /v2/state/ledger-end — current ledger offset.
   *
   * @returns {Promise<object>}
   */
  async ledgerEnd() {
    return this.ledgerApi({
      requestMethod: 'get',
      resource: '/v2/state/ledger-end',
    });
  }

  /**
   * POST /v2/state/active-contracts — query active contract set.
   *
   * @param {object} [body] - GetActiveContractsRequest body.
   * @returns {Promise<object>}
   */
  async getActiveContracts(body) {
    return this.ledgerApi({
      requestMethod: 'post',
      resource: '/v2/state/active-contracts',
      body,
    });
  }

  /**
   * POST /v2/updates/flats — flat transaction stream.
   *
   * @param {object} body - GetUpdatesRequest body.
   * @returns {Promise<object>}
   */
  async getUpdatesFlat(body) {
    return this.ledgerApi({
      requestMethod: 'post',
      resource: '/v2/updates/flats',
      body,
    });
  }

  /**
   * POST /v2/updates/transaction-by-id — fetch a transaction by update ID.
   *
   * @param {object} body - GetTransactionByIdRequest body.
   * @returns {Promise<object>}
   */
  async getTransactionById(body) {
    return this.ledgerApi({
      requestMethod: 'post',
      resource: '/v2/updates/transaction-by-id',
      body,
    });
  }

  /**
   * POST /v2/events/events-by-contract-id — fetch events for a contract.
   *
   * @param {object} body - GetEventsByContractIdRequest body.
   * @returns {Promise<object>}
   */
  async getEventsByContractId(body) {
    return this.ledgerApi({
      requestMethod: 'post',
      resource: '/v2/events/events-by-contract-id',
      body,
    });
  }

  /**
   * GET /v2/interactive-submission/preferred-package-version
   *
   * @param {object} query - Query params (package-name, parties, synchronizer-id).
   * @returns {Promise<object>}
   */
  async preferredPackageVersion(query) {
    return this.ledgerApi({
      requestMethod: 'get',
      resource: '/v2/interactive-submission/preferred-package-version',
      query,
    });
  }
}

// ---------------------------------------------------------------------------
// Factory function
// ---------------------------------------------------------------------------

/**
 * Create a SnapCip103Provider.
 *
 * @param {SnapCip103ProviderOptions} [options]
 * @returns {SnapCip103Provider}
 */
export function createSnapCip103Provider(options) {
  return new SnapCip103Provider(options);
}

/**
 * Create a provider pointing at a local snap dev server.
 *
 * @param {SnapCip103ProviderOptions} [options]
 * @returns {SnapCip103Provider}
 */
export function createLocalSnapCip103Provider(options) {
  return new SnapCip103Provider({
    snapId: LOCAL_SNAP_ID,
    ...options,
  });
}

// ---------------------------------------------------------------------------
// CIP-0103 provider announcement (canton:announceProvider custom event)
//
// Canton dApp SDKs discover providers by listening for this event on window.
// The provider is expected to have the standard CIP-0103 method surface.
// ---------------------------------------------------------------------------

/**
 * Announce the snap as a CIP-0103 provider, so dApps using
 * `@canton-network/dapp-sdk` can discover it automatically.
 *
 * @param {SnapCip103ProviderOptions} [options]
 * @returns {SnapCip103Provider} The announced provider instance.
 */
export function announceSnapCip103Provider(options) {
  const provider = new SnapCip103Provider(options);

  if (typeof window === 'undefined') {
    console.warn(
      '[cip103-snap-adapter] announceSnapCip103Provider requires a browser environment.',
    );
    return provider;
  }

  // Emit the provider info event that the dApp SDK listens for.
  // The shape follows the EIP-6963-style announcement pattern adapted for
  // CIP-0103: the detail contains { info, provider }.
  const detail = Object.freeze({
    info: Object.freeze({
      uuid: crypto.randomUUID(),
      name: 'CC Snap',
      icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg"/>',
      rdns: 'com.nodefortress.cc-snap',
      protocol: 'cip-0103',
    }),
    provider,
  });

  const announceEvent = new CustomEvent('canton:announceProvider', {
    detail,
  });
  window.dispatchEvent(announceEvent);

  // Also respond to future requestProvider events (late-loading dApps).
  window.addEventListener('canton:requestProvider', () => {
    window.dispatchEvent(
      new CustomEvent('canton:announceProvider', { detail }),
    );
  });

  return provider;
}

// ---------------------------------------------------------------------------
// Default export
// ---------------------------------------------------------------------------

export default SnapCip103Provider;
export { SnapCip103Provider, DEFAULT_SNAP_ID, LOCAL_SNAP_ID };
