# Canton Network Chain ID Documentation

## Overview

This document explains the Canton Network chain ID and addresses the feedback from MetaMask regarding chain ID usage.

## Background

### The Issue

During MetaMask's code review, they identified that Canton Network was using Starknet's mainnet chain ID (`constants.StarknetChainId.SN_MAIN` = `0x534e5f4d41494e`), which caused confusion. Canton Network is a distinct blockchain network and should have its own unique chain ID.

**Original problematic code:**
```typescript
export const CANTON_MAINNET_NETWORK: Network = {
  name: 'Canton Mainnet',
  chainId: constants.StarknetChainId.SN_MAIN,  // ❌ Using Starknet's chain ID
  baseUrl: 'https://ccexplorer.io',
  // ...
};
```

## Canton Network Chain ID

### Chain ID Specification

Canton Network now uses its own unique chain ID:

- **Chain ID (Hex):** `0x43414E544F4E5F4D41494E`
- **String Representation:** `CANTON_MAIN`
- **Encoding:** ASCII text encoded as hexadecimal (following Starknet's pattern)

### Why This Format?

The chain ID format follows the same pattern used by Starknet:
- Starknet Mainnet: `0x534e5f4d41494e` (ASCII hex for "SN_MAIN")
- Starknet Sepolia: `0x534e5f5345504f4c4941` (ASCII hex for "SN_SEPOLIA")
- Canton Mainnet: `0x43414E544F4E5F4D41494E` (ASCII hex for "CANTON_MAIN")

This format provides:
1. **Human-readable representation** when decoded from hex
2. **Uniqueness** - no collision with other networks
3. **Consistency** with Starknet's chain ID pattern (since Canton uses Starknet.js library)
4. **Easy verification** - anyone can decode the hex to verify it says "CANTON_MAIN"

### Verification

You can verify the chain ID encoding:

```javascript
// Convert hex to ASCII
const chainId = '0x43414E544F4E5F4D41494E';
const ascii = Buffer.from(chainId.slice(2), 'hex').toString('ascii');
console.log(ascii); // Output: "CANTON_MAIN"

// Convert ASCII to hex
const str = 'CANTON_MAIN';
const hex = '0x' + Buffer.from(str, 'ascii').toString('hex').toUpperCase();
console.log(hex); // Output: "0x43414E544F4E5F4D41494E"
```

## Implementation

### Updated Code

The Canton Network chain ID is now defined as a constant:

```typescript
// packages/cc-snap/src/utils/constants.ts

/**
 * Canton Network Mainnet Chain ID
 * 
 * This is Canton Network's unique chain ID, encoded as ASCII hex following
 * the same pattern as Starknet chain IDs.
 * 
 * Hex: 0x43414E544F4E5F4D41494E
 * ASCII: CANTON_MAIN
 * 
 * This is distinct from Starknet's mainnet chain ID (0x534e5f4d41494e / "SN_MAIN")
 */
export const CANTON_CHAIN_ID = '0x43414E544F4E5F4D41494E' as const;

export const CANTON_MAINNET_NETWORK: Network = {
  name: 'Canton Mainnet',
  chainId: CANTON_CHAIN_ID,  // ✅ Using Canton's own chain ID
  baseUrl: 'https://ccexplorer.io',
  nodeUrl: '',
  accountClassHash: '',
};
```

### Impact on Configuration

All configuration mappings have been updated to use the Canton chain ID:

1. **Explorer URLs** (`config.ts`):
   ```typescript
   explorer: {
     [CANTON_CHAIN_ID]: 'https://ccexplorer.io/parties/${address}',
   }
   ```

2. **RPC V8 Enablement** (`config.ts`):
   ```typescript
   enableRPCV8: {
     [CANTON_CHAIN_ID]: true,
   }
   ```

3. **Token Configuration** (`constants.ts`):
   ```typescript
   export const CC_MAINNET: Cip56Token = {
     // ...
     chainId: CANTON_CHAIN_ID,
   };
   ```

## Testing

All tests have been updated to use the Canton chain ID instead of Starknet's chain ID. This ensures:
- Network resolution works correctly with Canton chain ID
- Token management uses the correct chain ID
- Transaction filtering works properly
- RPC endpoint resolution functions correctly

## Migration Notes

### For Users

No action required. The chain ID change is transparent to users. Account derivation and private keys remain unchanged as they are based on BIP44 path `m/44'/6767'` (Canton's registered coin type), not the chain ID.

### For Developers

If you're integrating with this snap:
- Use `CANTON_CHAIN_ID` constant when referencing Canton mainnet
- Do not use `constants.StarknetChainId.SN_MAIN` for Canton Network
- Chain ID is now properly namespaced to Canton Network

## References

- [MetaMask Snaps Documentation](https://docs.metamask.io/snaps/)
- [Starknet Chain IDs](https://docs.starknet.io/documentation/architecture_and_concepts/Network_Architecture/chain_id/)
- [BIP44 - Multi-Account Hierarchy for Deterministic Wallets](https://github.com/bitcoin/bips/blob/master/bip-0044.mediawiki)

## FAQ

### Q: Why not use a numeric chain ID like Ethereum?

A: Canton Network follows Starknet's pattern of using ASCII-encoded hex chain IDs for consistency with the underlying Starknet.js library and tooling.

### Q: Will this break existing accounts?

A: No. Account derivation is based on the BIP44 path (`m/44'/6767'`) which uses Canton's coin type, not the chain ID. The chain ID is only used for network identification and routing.

### Q: Can I still use Starknet libraries with Canton Network?

A: Yes. Canton Network uses Starknet.js for cryptographic operations and transaction handling. The chain ID is just a network identifier.

### Q: What if I have transactions stored with the old chain ID?

A: The snap's state migration ensures all stored data is updated to use the correct Canton chain ID. No data loss occurs.

---

**Last Updated:** 2026-02-27  
**Version:** 1.0
