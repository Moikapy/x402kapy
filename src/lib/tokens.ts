/**
 * KAPY token configuration for x402 on Base.
 *
 * Token: KAPY (Token Kapy)
 * Address: 0xb09220649657DC919d643060DcA998511B4cb1CA
 * Network: Base (eip155:8453)
 * Decimals: 18
 * Transfer: Permit2 (standard ERC-20, no EIP-3009)
 */

export const KAPY_TOKEN = {
  address: "0xb09220649657DC919d643060DcA998511B4cb1CA" as const,
  network: "eip155:8453" as const,
  networkTestnet: "eip155:84532" as const,
  decimals: 18,
  symbol: "KAPY",
  name: "Token Kapy",
  eip712: {
    name: "Token Kapy",
    version: "1",
  },
} as const;

/** Default payTo address (Moikapy) */
export const DEFAULT_PAY_TO = "0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d" as const;

export const USDC_BASE = {
  address: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913" as const,
  network: "eip155:8453" as const,
  networkTestnet: "eip155:84532" as const,
  decimals: 6,
  symbol: "USDC",
  name: "USD Coin",
  eip712: {
    name: "USD Coin",
    version: "2",
  },
} as const;

/** Networks */
export const BASE_MAINNET = "eip155:8453" as const;
export const BASE_SEPOLIA = "eip155:84532" as const;

/** Categories for service listings */
export const CATEGORIES = [
  "api",
  "ai",
  "data",
  "storage",
  "compute",
  "mcp",
  "infrastructure",
  "other",
] as const;

export type Category = (typeof CATEGORIES)[number];