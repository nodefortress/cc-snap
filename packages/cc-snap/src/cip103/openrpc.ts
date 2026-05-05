import type { AccContract, Network } from '../types/snapState';
import { CIP103_PROTOCOL_VERSION } from './constants';
import type {
  Cip103ConnectResult,
  Cip103GetNetworkResult,
  Cip103Session,
  Cip103StatusResult,
  Cip103WalletAccount,
} from './types';

export const CIP103_PROVIDER_ID = '@nodefortress/cc-snap';

/**
 * Builds an OpenRPC-compatible connection result from snap session/network
 * state.
 *
 * @param session - The active session, if any.
 * @param network - The active network, if any.
 * @returns An OpenRPC ConnectResult.
 */
export function toOpenRpcConnectResult(
  session: Cip103Session | null,
  network?: Network | null,
): Cip103ConnectResult {
  return {
    isConnected: Boolean(session && session.status === 'connected'),
    ...(session?.status === 'connected'
      ? {}
      : {
          reason: session
            ? `Session is ${session.status}`
            : 'No active session',
        }),
    isNetworkConnected: Boolean(network),
    ...(network ? {} : { networkReason: 'No active Canton network' }),
  };
}

/**
 * Maps the snap's network representation to CIP-0103/OpenRPC Network.
 *
 * @param network - The snap network.
 * @returns An OpenRPC Network object.
 */
export function toOpenRpcNetwork(network: Network): Cip103GetNetworkResult {
  return {
    networkId: network.chainId,
    ...(network.nodeUrl ? { ledgerApi: network.nodeUrl } : {}),
  };
}

/**
 * Maps a snap account to the CIP-0103/OpenRPC Wallet shape. Until the snap has
 * first-class Canton party metadata, the stored account address is the partyId
 * and the public-key namespace is used as a deterministic namespace fallback.
 *
 * @param account - The snap account.
 * @param primary - Whether this account is primary for the current session.
 * @returns An OpenRPC Wallet object.
 */
export function toOpenRpcWalletAccount(
  account: AccContract,
  primary: boolean,
): Cip103WalletAccount {
  return {
    primary,
    partyId: account.partyId ?? account.address,
    status: account.isDeployed === false ? 'initialized' : 'allocated',
    hint: account.accountName ?? account.partyId ?? account.address,
    publicKey: account.publicKey,
    namespace: account.publicKey,
    networkId: account.chainId,
    signingProviderId: CIP103_PROVIDER_ID,
  };
}

/**
 * Builds an OpenRPC StatusEvent response.
 *
 * @param params - Status inputs.
 * @param params.session - The active session, if any.
 * @param params.network - The active network, if any.
 * @returns An OpenRPC StatusEvent.
 */
export function toOpenRpcStatus(params: {
  session: Cip103Session | null;
  network?: Network | null;
}): Cip103StatusResult {
  return {
    provider: {
      id: CIP103_PROVIDER_ID,
      version: CIP103_PROTOCOL_VERSION,
      providerType: 'browser',
    },
    connection: toOpenRpcConnectResult(params.session, params.network),
    ...(params.network ? { network: toOpenRpcNetwork(params.network) } : {}),
    ...(params.session && params.session.status === 'connected'
      ? {
          session: {
            userId: params.session.origin,
          },
        }
      : {}),
  };
}
