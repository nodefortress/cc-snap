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

- **Chain ID:** `canton:mainnet`
- **Format:** Plain string identifier

### Why This Format?

The chain ID uses a simple, human-readable string format:
- Canton Mainnet: `canton:mainnet`

This format was chosen because:
1. **Human-readable** - immediately clear what network this represents
2. **Unique** - no collision with other networks (Starknet uses hex-encoded strings)
3. **Simple** - no need for encoding/decoding
4. **Standard** - follows the `namespace:network` pattern common in multi-chain applications

For comparison, Starknet uses ASCII-encoded hex chain IDs:
- Starknet Mainnet: `0x534e5f4d41494e` (ASCII hex for "SN_MAIN")
- Starknet Sepolia: `0x534e5f5345504f4c4941` (ASCII hex for "SN_SEPOLIA")

## Implementation

### Updated Code

The Canton Network chain ID is now defined as a constant:

```typescript
// packages/cc-snap/src/utils/constants.ts

/**
 * Canton Network Mainnet Chain ID.
 *
 * @see {@link /docs/canton-network-chain-id.md} for detailed documentation
 */
export const CANTON_CHAIN_ID = 'canton:mainnet' as const;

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
     ['canton:mainnet']: 'https://ccexplorer.io/parties/${address}',
   }
   ```

2. **RPC V8 Enablement** (`config.ts`):
   ```typescript
   enableRPCV8: {
     ['canton:mainnet']: true,
   }
   ```

3. **Token Configuration** (`constants.ts`):
   ```typescript
   export const CC_MAINNET: Cip56Token = {
     // ...
     chainId: CANTON_CHAIN_ID,  // 'canton:mainnet'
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

A: Canton Network uses a string-based chain ID (`canton:mainnet`) for better human readability and to follow common multi-chain naming patterns. This is distinct from Starknet's approach of ASCII-encoded hex strings.

### Q: Will this break existing accounts?

A: No. Account derivation is based on the BIP44 path (`m/44'/6767'`) which uses Canton's coin type, not the chain ID. The chain ID is only used for network identification and routing.

### Q: Can I still use Starknet libraries with Canton Network?

A: Yes. Canton Network uses Starknet.js for cryptographic operations and transaction handling. The chain ID is just a network identifier and doesn't affect the underlying cryptography.

### Q: How is this different from the previous implementation?

A: Previously, Canton Network incorrectly used Starknet's mainnet chain ID (`0x534e5f4d41494e`). Now it has its own unique identifier (`canton:mainnet`) to avoid confusion and properly represent Canton as a distinct network.

---

**Last Updated:** 2026-03-02  
**Version:** 1.1
