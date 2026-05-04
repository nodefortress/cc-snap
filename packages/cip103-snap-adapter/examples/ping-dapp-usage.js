/**
 * Example: How the Canton Ping dApp would use the snap adapter.
 *
 * This mirrors the patterns from:
 *   - LedgerSubmission.tsx (prepareExecuteAndWait, transaction-by-id)
 *   - LedgerQuery.tsx (preferred-package-version)
 *   - App.tsx (version check, connect, status, event listeners)
 *
 * Copy cip103-snap-adapter.js into your project and import it.
 */

import { createSnapCip103Provider } from '../cip103-snap-adapter.js';

// ---------------------------------------------------------------------------
// 1. Create the provider
// ---------------------------------------------------------------------------

const provider = createSnapCip103Provider({
  // For local development, use:
  // snapId: 'local:http://localhost:8081',
});

// ---------------------------------------------------------------------------
// 2. App.tsx pattern: check version, connect, listen for events
// ---------------------------------------------------------------------------

async function initApp() {
  // Check participant connectivity (GET /v2/version)
  const versionResult = await provider.ledgerVersion();
  console.log('Canton participant version:', versionResult);

  // Connect with the scopes the ping dApp needs
  const { session } = await provider.connect({
    scopes: [
      'accounts:read',
      'network:read',
      'transaction:sign',
      'ledger:read',
    ],
    networkChainId: 'canton:mainnet',
  });
  console.log('Connected, session:', session);

  // Get primary account (the party we'll act as)
  const primaryAccount = await provider.getPrimaryAccount();
  console.log('Primary account:', primaryAccount);

  // Register event listeners (matches sdk.onTxChanged etc.)
  provider.onTxChanged((event) => {
    console.log('Transaction completed:', event.tx?.updateId);
  });

  provider.onStatusChanged((status) => {
    console.log('Status changed:', status.connection?.isConnected);
  });

  provider.onAccountsChanged((accounts) => {
    console.log('Accounts changed:', accounts.length);
  });

  return primaryAccount;
}

// ---------------------------------------------------------------------------
// 3. LedgerQuery.tsx pattern: preferred-package-version
// ---------------------------------------------------------------------------

async function getPreferredPackageVersion(primaryParty, synchronizerId) {
  const result = await provider.preferredPackageVersion({
    'package-name': 'Splice.Amulet',
    parties: primaryParty, // adapter passes through; wallet-api overwrites to authenticated party
    'synchronizer-id': synchronizerId,
  });
  console.log('Preferred package version:', result);
  return result;
}

// ---------------------------------------------------------------------------
// 4. LedgerSubmission.tsx pattern: create a Ping command
// ---------------------------------------------------------------------------

async function createPing(initiator, receiver) {
  // prepareExecuteAndWait: snap prepares → user approves → snap signs → execute → wait
  const result = await provider.prepareExecuteAndWait({
    commands: {
      create: {
        templateId: 'Splice.Amulet.Ping:Ping',
        createArguments: {
          initiator,
          receiver,
        },
      },
    },
  });

  console.log('Ping created:');
  console.log('  updateId:', result.tx.updateId);
  console.log('  offset:', result.tx.offset);
  console.log('  status:', result.tx.status);

  return result;
}

// ---------------------------------------------------------------------------
// 5. LedgerSubmission.tsx pattern: exercise Pong choice
// ---------------------------------------------------------------------------

async function exercisePong(contractId, initiator) {
  const result = await provider.prepareExecuteAndWait({
    commands: {
      exercise: {
        templateId: 'Splice.Amulet.Ping:Ping',
        contractId,
        choice: 'Ping_Pong',
        choiceArgument: {},
      },
    },
  });

  console.log('Pong exercised:', result.tx.updateId);
  return result;
}

// ---------------------------------------------------------------------------
// 6. LedgerSubmission.tsx pattern: look up transaction by ID
// ---------------------------------------------------------------------------

async function getTransactionById(updateId) {
  const result = await provider.getTransactionById({
    updateId,
    transactionFormat: {
      eventFormat: {
        verbose: true,
      },
      transactionShape: 'TRANSACTION_SHAPE_ACS_DELTA',
    },
  });

  console.log('Transaction:', result);
  return result;
}

// ---------------------------------------------------------------------------
// 7. Active contracts query (portfolio-style)
// ---------------------------------------------------------------------------

async function queryActiveContracts() {
  const result = await provider.getActiveContracts({
    eventFormat: {
      verbose: true,
      filtersByParty: {}, // wallet-api injects the authenticated party
    },
  });

  console.log('Active contracts:', result);
  return result;
}

// ---------------------------------------------------------------------------
// 8. Flat updates stream (portfolio transaction history)
// ---------------------------------------------------------------------------

async function getTransactionHistory(beginOffset, endOffset) {
  const result = await provider.getUpdatesFlat({
    beginExclusive: beginOffset,
    endInclusive: endOffset,
    updateFormat: {
      includeTransactions: {
        eventFormat: {
          verbose: true,
          filtersByParty: {}, // wallet-api injects the authenticated party
        },
        transactionShape: 'TRANSACTION_SHAPE_ACS_DELTA',
      },
    },
  });

  console.log('Updates:', result);
  return result;
}

// ---------------------------------------------------------------------------
// 9. Disconnect
// ---------------------------------------------------------------------------

async function cleanup() {
  await provider.disconnect();
  provider.destroy();
  console.log('Disconnected and cleaned up');
}

// ---------------------------------------------------------------------------
// Run
// ---------------------------------------------------------------------------

try {
  const account = await initApp();
  const partyId = account?.partyId ?? account?.address;
  
  if (partyId) {
    await getPreferredPackageVersion(partyId, 'global-domain::122abc');
    await createPing(partyId, 'bob::some-fingerprint');
  }
} catch (e) {
  console.error('Error:', e);
} finally {
  // cleanup when done
  // await cleanup();
}
