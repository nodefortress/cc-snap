import type { BIP44AddressKeyDeriver } from '@metamask/key-tree';
import { getBIP44AddressKeyDeriver } from '@metamask/key-tree';
import type { Component, DialogResult, Json } from '@metamask/snaps-sdk';
import { DialogType, panel, type SnapsProvider } from '@metamask/snaps-sdk';
import * as ed from '@noble/ed25519';

declare const snap: SnapsProvider;

/**
 * Retrieves the current SnapsProvider.
 *
 * @returns The current SnapsProvider.
 */
export function getProvider(): SnapsProvider {
  return snap;
}

const hexToBytes = (h: string): Uint8Array => {
  if (h.startsWith('0x')) h = h.slice(2);
  const out = new Uint8Array(h.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(h.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
};

const bytesToHex = (bytes: Uint8Array): string =>
  '0x' + Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');

/**
 * Drop-in replacement for getBip44Deriver, but using:
 *   m/44'/6767'/0'/0'/{hdIndex}'
 * with Ed25519 (SLIP-10).
 */
export async function getEd25519Deriver() {
  console.log('[Canton Snap] getEd25519Deriver()');
  return async (hdIndex: number) => {
    const path = [
      'm',
      "44'",
      "6767'",
      "0'",
      "0'",
      `${hdIndex}'`,
    ];

    console.log('[Canton Snap] Deriving key for index', hdIndex, 'path', path.join('/'));

    const node = await snap.request({
      method: 'snap_getBip32Entropy',
      params: {
        curve: 'ed25519',
        path,
      },
    });

    const privBytes = hexToBytes(node.privateKey);
    const pubBytes = await ed.getPublicKey(privBytes);

    return {
      privateKey: privBytes,          // Uint8Array
      publicKey: pubBytes,            // Uint8Array
      path,
      curve: 'ed25519',
    };
  };
}


/**
 * Retrieves a BIP44AddressKeyDeriver object.
 *
 * @returns A Promise that resolves to a BIP44AddressKeyDeriver object.
 */
export async function getBip44Deriver(): Promise<BIP44AddressKeyDeriver> {
  console.log('getBip44Deriver()');
  const bip44Node = await snap.request({
    method: 'snap_getBip44Entropy',
    params: {
      coinType: 6767,
    },
  });
  return getBIP44AddressKeyDeriver(bip44Node);
}

/**
 * Displays a confirmation dialog with the specified interface id.
 *
 * @param interfaceId - A string representing the id of the interface.
 * @returns A Promise that resolves to the result of the dialog.
 */
export async function createInteractiveConfirmDialog(
  interfaceId: string,
): Promise<DialogResult> {
  return snap.request({
    method: 'snap_dialog',
    params: {
      type: DialogType.Confirmation,
      id: interfaceId,
    },
  });
}

/**
 * Displays a confirmation dialog with the specified components.
 *
 * @param components - An array of components to display in the dialog.
 * @returns A Promise that resolves to the result of the dialog.
 */
export async function confirmDialog(
  components: Component[],
): Promise<DialogResult> {
  return snap.request({
    method: 'snap_dialog',
    params: {
      type: DialogType.Confirmation,
      content: panel(components),
    },
  });
}

/**
 * Displays a alert dialog with the specified components.
 *
 * @param components - An array of components to display in the dialog.
 * @returns A Promise that resolves to the result of the dialog.
 */
export async function alertDialog(
  components: Component[],
): Promise<DialogResult> {
  return snap.request({
    method: 'snap_dialog',
    params: {
      type: DialogType.Alert,
      content: panel(components),
    },
  });
}

/**
 * Retrieves the current state data.
 *
 * @returns A Promise that resolves to the current state data.
 */
export async function getStateData<State>(): Promise<State> {
  return (await snap.request({
    method: 'snap_manageState',
    params: {
      operation: 'get',
    },
  })) as unknown as State;
}

/**
 * Sets the current state data to the specified data.
 *
 * @param data - The new state data to set.
 */
export async function setStateData<State>(data: State) {
  await snap.request({
    method: 'snap_manageState',
    params: {
      operation: 'update',
      newState: data as unknown as Record<string, Json>,
    },
  });
}
