import { describe, it, expect } from "vitest";
import {
  KAPY_TOKEN,
  USDC_BASE,
  BASE_MAINNET,
  BASE_SEPOLIA,
  DEFAULT_PAY_TO,
  CATEGORIES,
} from "@/lib/tokens";

describe("tokens", () => {
  it("KAPY_TOKEN has correct address", () => {
    expect(KAPY_TOKEN.address).toBe(
      "0xb09220649657DC919d643060DcA998511B4cb1CA"
    );
  });

  it("KAPY_TOKEN has 18 decimals", () => {
    expect(KAPY_TOKEN.decimals).toBe(18);
  });

  it("KAPY_TOKEN has EIP-712 metadata", () => {
    expect(KAPY_TOKEN.eip712.name).toBe("Token Kapy");
    expect(KAPY_TOKEN.eip712.version).toBe("1");
  });

  it("KAPY_TOKEN targets Base mainnet", () => {
    expect(KAPY_TOKEN.network).toBe("eip155:8453");
  });

  it("KAPY_TOKEN has testnet network", () => {
    expect(KAPY_TOKEN.networkTestnet).toBe("eip155:84532");
  });

  it("USDC_BASE has correct address", () => {
    expect(USDC_BASE.address).toBe(
      "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913"
    );
  });

  it("USDC_BASE has 6 decimals", () => {
    expect(USDC_BASE.decimals).toBe(6);
  });

  it("USDC_BASE has EIP-712 metadata", () => {
    expect(USDC_BASE.eip712.name).toBe("USD Coin");
    expect(USDC_BASE.eip712.version).toBe("2");
  });

  it("network constants are correct", () => {
    expect(BASE_MAINNET).toBe("eip155:8453");
    expect(BASE_SEPOLIA).toBe("eip155:84532");
  });

  it("DEFAULT_PAY_TO is set", () => {
    expect(DEFAULT_PAY_TO).toBe("0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d");
    expect(DEFAULT_PAY_TO).toMatch(/^0x[a-fA-F0-9]{40}$/);
  });

  it("CATEGORIES includes expected values", () => {
    expect(CATEGORIES).toContain("api");
    expect(CATEGORIES).toContain("ai");
    expect(CATEGORIES).toContain("data");
    expect(CATEGORIES).toContain("mcp");
    expect(CATEGORIES.length).toBe(8);
  });
});