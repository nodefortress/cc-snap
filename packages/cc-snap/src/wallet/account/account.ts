import { sha256 } from '@noble/hashes/sha256';

import { Config } from '../../config';
import type { AccContract, AccountMetaData } from '../../types/snapState';
import { getDefaultAccountName } from '../../utils/account';
import { getNonce } from '../../utils/keyPair';
import { WalletApi } from './walletApi';

export const DefaultAccountMetaData: AccountMetaData = {
  accountName: getDefaultAccountName(0),
};

// --- utils ---

/**
 *
 * @param bytes
 */
function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

/**
 *
 * @param b64
 */
function base64ToBytes(b64: string): Uint8Array {
  // Snaps run in a browser-like env, so atob is available.
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) {
    out[i] = bin.charCodeAt(i);
  }
  return out;
}

/**
 *
 * @param hex
 */
function hexToBytes(hex: string): Uint8Array {
  if (hex.startsWith('0x')) {
    hex = hex.slice(2);
  }
  if (hex.length % 2 !== 0) {
    throw new Error(`Invalid hex string length: ${hex.length}`);
  }
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) {
    out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

// prefix a 32-bit big-endian int to a byte array
/**
 *
 * @param value
 * @param bytes
 */
function prefixedInt(value: number, bytes: Uint8Array): Uint8Array {
  const out = new Uint8Array(4 + bytes.length);
  out[0] = (value >>> 24) & 0xff;
  out[1] = (value >>> 16) & 0xff;
  out[2] = (value >>> 8) & 0xff;
  out[3] = value & 0xff;
  out.set(bytes, 4);
  return out;
}

// --- Canton key/fingerprint helpers ---

// Normalize an Ed25519 public key input into bytes
// Accepts:
// - base64 string (with '=' padding)
// - 0x-prefixed or bare hex
// - Uint8Array
/**
 *
 * @param pub
 */
function normalizeEd25519PublicKey(pub: string | Uint8Array): Uint8Array {
  if (pub instanceof Uint8Array) {
    return pub;
  }

  if (typeof pub !== 'string') {
    throw new Error('Unsupported publicKey type');
  }

  // crude heuristic: if it has non-hex chars or '=', treat as base64
  if (/[^0-9a-fA-F]/.test(pub.replace(/^0x/, ''))) {
    // assume base64
    return base64ToBytes(pub);
  }

  // otherwise hex
  return hexToBytes(pub);
}

/**
 *
 * @param publicKey
 */
function signingPublicKeyFromEd25519(publicKey: string | Uint8Array): {
  format: number;
  publicKey: Uint8Array;
  scheme: number;
  keySpec: number;
  usage: number[];
} {
  return {
    format: 3, // matches your existing Canton SigningPublicKey format enum
    publicKey: normalizeEd25519PublicKey(publicKey),
    scheme: 1, // e.g. Ed25519
    keySpec: 1,
    usage: [],
  };
}

// Canton hash: sha256 over [u32(purpose) || bytes], then multihash prefix 0x12 0x20, hex-encoded
/**
 *
 * @param purpose
 * @param bytes
 */
function computeSha256CantonHash(purpose: number, bytes: Uint8Array): string {
  const hashInput = prefixedInt(purpose, bytes);
  const hash = sha256(hashInput); // Uint8Array(32)
  const multiprefix = new Uint8Array([0x12, 0x20]); // multihash: sha2-256, 32 bytes
  const out = new Uint8Array(multiprefix.length + hash.length);
  out.set(multiprefix, 0);
  out.set(hash, multiprefix.length);
  return bytesToHex(out); // no 0x prefix, matches your previous .toString('hex')
}

// publicKey: base64, hex, Uint8Array, or { publicKey: Uint8Array, ... }
/**
 *
 * @param publicKey
 */
export function createPartyIdFromKey(
  publicKey: string | Uint8Array | { publicKey: Uint8Array | string },
): string {
  console.log('createPartyIdFromKey', publicKey);
  let keyObj:
    | {
        publicKey: Uint8Array;
        format: number;
        scheme: number;
        keySpec: number;
        usage: number[];
      }
    | { publicKey: Uint8Array };

  if (typeof publicKey === 'string' || publicKey instanceof Uint8Array) {
    keyObj = signingPublicKeyFromEd25519(publicKey);
  } else {
    keyObj = {
      ...publicKey,
      publicKey: normalizeEd25519PublicKey(publicKey.publicKey),
    };
  }

  const hashPurpose = 12; // PublicKeyFingerprint
  const hash = computeSha256CantonHash(hashPurpose, keyObj.publicKey);

  return `${Config.partyHint}::${hash}`;
}

/**
 * Account object that holds the private key, public key, address, chain id,
 * hd index, address salt and the `CairoAccountContract`.
 *
 * It can serialize itself to be persisted in the state.
 */
export class Account {
  privateKey: string;

  publicKey: string;

  address: string;

  chainId: string;

  hdIndex: number;

  addressSalt: string;

  metadata: AccountMetaData = Object.assign({}, DefaultAccountMetaData);

  constructor(props: {
    privateKey: string;
    publicKey: string;
    chainId: string;
    hdIndex: number;
    addressSalt: string;
    jsonData?: AccountMetaData;
  }) {
    this.privateKey = props.privateKey;
    this.publicKey = props.publicKey;
    this.chainId = props.chainId;
    this.hdIndex = props.hdIndex;
    this.addressSalt = props.addressSalt;
    this.address = createPartyIdFromKey(props.publicKey);

    // this.accountContract = props.accountContract;
    this.#jsonDataToMetaData(props.jsonData);
  }

  #jsonDataToMetaData(jsonData?: Partial<AccContract>): void {
    if (!jsonData) {
      this.metadata.accountName = getDefaultAccountName(this.hdIndex);
      return;
    }
    if (jsonData.accountName === undefined) {
      this.metadata.accountName = getDefaultAccountName(this.hdIndex);
    } else {
      this.metadata.accountName = jsonData.accountName;
    }
  }

  /**
   * Serialize the `Account` object.
   *
   * @returns A promise that resolves to the serialized `Account` object.
   */
  async serialize(): Promise<AccContract> {
    // When an Account object is discovered by the account service,
    // it should already cache the status of requireDeploy and requireUpgrade.
    // const [upgradeRequired, deployRequired, isDeployed] = await Promise.all([
    //   this.accountContract.isRequireUpgrade(),
    //   this.accountContract.isRequireDeploy(),
    //   this.accountContract.isDeployed(),
    // ]);
    console.log('serialize()');
    const nonce = getNonce(this.publicKey, this.privateKey);

    const party = await WalletApi.getParty(this.address, nonce);

    console.log('serialize() isDeployed', party.isDeployed);

    return {
      addressSalt: this.publicKey,
      publicKey: this.publicKey,
      address: this.address,
      addressIndex: this.hdIndex,
      chainId: this.chainId,
      isDeployed: party.isDeployed,
      transferPreapproved: party.transferPreapproved,
      mergeDelegationCreated: party.mergeDelegationCreated,
      deployRequired: true,
      upgradeRequired: false,
      accountName: this.metadata.accountName,
    };
  }
}
