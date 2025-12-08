import type { BIP44AddressKeyDeriver } from '@metamask/key-tree';
import { getBIP44AddressKeyDeriver } from '@metamask/key-tree';
import { utils } from 'ethers';
import { number, ec } from 'starknet_v4.22.0';
import * as ed from '@noble/ed25519';

import nacl from 'tweetnacl';
import naclUtil from 'tweetnacl-util';

const hexToBytes = (h) => {
  if (h.startsWith('0x')) h = h.slice(2);
  const out = new Uint8Array(h.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(h.slice(i*2, i*2+2), 16);
  return out;
};

export const signTransactionHash = (txHash, privateKey) => {
  const decodedKey = naclUtil.decodeBase64(privateKey);
  return naclUtil.encodeBase64(nacl.sign.detached(naclUtil.decodeBase64(txHash), decodedKey));
};

export const getNonce = (publicKey, privateKey) => {
  const nonceTimestamp = Date.now().toString();

  return {
    timestamp: nonceTimestamp,
    signature: signTransactionHash(naclUtil.encodeBase64(new TextEncoder().encode(nonceTimestamp)), privateKey),
    publicKey,
  }
}

/**
 *
 * @param wallet
 */
// export async function getAddressKeyDeriver(wallet) {
//   console.log('getAddressKeyDeriver()');
//   return async (account = 0, change = 0, addressIndex = 0) => {
//     const key = `${account}/${change}/${addressIndex}`;

//     const path = [
//       "m", "44'", "6767'",
//       `${account}'`,
//       `${change}'`,
//       `${addressIndex}'`,
//     ];

//     console.log('derivation path', path.join('/'));

//     const node = await wallet.request({
//       method: 'snap_getBip32Entropy',
//       params: { curve: 'ed25519', path },
//     });

//     const priv = hexToBytes(node.privateKey);      // 32 bytes
//     const pub  = await ed.getPublicKey(priv);      // 32 bytes

//     const result = {
//       privateKey: priv,           // Uint8Array
//       publicKey: pub,             // Uint8Array
//       curve: 'ed25519',
//       path: { account, change, addressIndex },
//     };

//     console.log('getAddressKeyDeriver() result', JSON.stringify(result, null, 2));
//     return result;
//   };
// }

/**
 *
 * @param wallet
 */
// export async function getAddressKeyDeriver(wallet) {
//   const bip44Node = await wallet.request({
//     method: 'snap_getBip44Entropy',
//     params: {
//       coinType: 6767,
//     },
//   });

//   // `m / purpose' / coin_type' / account' / change / address_index`
//   // `m / 44' / 67≈67' / 0' / 0 / {index}`
//   return getBIP44AddressKeyDeriver(bip44Node);
// }

/**
 *
 * @param keySeed
 * @param keyValueLimit
 */
export function grindKey(keySeed: string, keyValueLimit = ec.ec.n): string {
  if (!keyValueLimit) {
    return keySeed;
  }
  const sha256EcMaxDigest = number.toBN(
    '1 00000000 00000000 00000000 00000000 00000000 00000000 00000000 00000000',
    16,
  );
  const maxAllowedVal = sha256EcMaxDigest.sub(
    sha256EcMaxDigest.mod(keyValueLimit),
  );

  // Make sure the produced key is derived by the Stark EC order,
  // and falls within the range [0, maxAllowedVal).
  let i = 0;
  let key;
  do {
    key = hashKeyWithIndex(keySeed, i);
    i += 1;
  } while (!key.lt(maxAllowedVal));
  // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
  return `0x${key.umod(keyValueLimit).toString('hex')}`;
}

/**
 *
 * @param key
 * @param index
 */
function hashKeyWithIndex(key: string, index: number) {
  const payload = utils.concat([utils.arrayify(key), utils.arrayify(index)]);
  const hash = utils.sha256(payload);
  return number.toBN(hash);
}

/**
 *
 * @param keyDeriver
 * @param addressIndex
 */
export async function getAddressKey(
  keyDeriver,
  addressIndex = 0,
) {
  console.log('getAddressKey() addressIndex', addressIndex);
  console.log('getAddressKey() keyDeriver', keyDeriver);

  const { publicKey, privateKey } = await keyDeriver(addressIndex);

  console.log('privateKey', privateKey);

  return {
    publicKey,
    privateKey,
    derivationPath: keyDeriver.path,
  };
}
