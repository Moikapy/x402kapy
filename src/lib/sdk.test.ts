import { describe, it, expect } from "vitest";
import {
  buildAccepts,
  kapyRouteConfig,
  KAPY_TOKEN,
  USDC_BASE,
  BASE_MAINNET,
  BASE_SEPOLIA,
  DEFAULT_PAY_TO,
} from "@/lib/sdk";

describe("buildAccepts", () => {
  it("creates KAPY+USDC accepts by default (mainnet)", () => {
    const result = buildAccepts({
      price: "1",
      payTo: DEFAULT_PAY_TO,
    });

    expect(result).toHaveLength(2);
    expect(result[0].asset).toBe(KAPY_TOKEN.address);
    expect(result[0].network).toBe(BASE_MAINNET);
    expect(result[0].scheme).toBe("exact");
    expect(result[0].payTo).toBe(DEFAULT_PAY_TO);
    expect(result[0].extra!.name).toBe("Token Kapy");
    expect(result[0].extra!.version).toBe("1");

    expect(result[1].asset).toBe(USDC_BASE.address);
    expect(result[1].network).toBe(BASE_MAINNET);
  });

  it("creates KAPY-only accepts", () => {
    const result = buildAccepts({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      tokens: ["kapy"],
    });

    expect(result).toHaveLength(1);
    expect(result[0].asset).toBe(KAPY_TOKEN.address);
  });

  it("creates USDC-only accepts", () => {
    const result = buildAccepts({
      price: "$0.01",
      payTo: DEFAULT_PAY_TO,
      tokens: ["usdc"],
    });

    expect(result).toHaveLength(1);
    expect(result[0].asset).toBe(USDC_BASE.address);
  });

  it("uses testnet network when testnet=true", () => {
    const result = buildAccepts({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      testnet: true,
    });

    expect(result[0].network).toBe(BASE_SEPOLIA);
    expect(result[1].network).toBe(BASE_SEPOLIA);
  });

  it("converts human-readable KAPY price to atomic units", () => {
    const result = buildAccepts({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      tokens: ["kapy"],
    });

    // 1 KAPY = 10^18 atomic units
    expect(result[0].price).toBe("1000000000000000000");
  });

  it("passes dollar-string USDC price through", () => {
    const result = buildAccepts({
      price: "$0.01",
      payTo: DEFAULT_PAY_TO,
      tokens: ["usdc"],
    });

    expect(result[0].price).toBe("$0.01");
  });

  it("converts numeric USDC price to atomic units", () => {
    const result = buildAccepts({
      price: "0.01",
      payTo: DEFAULT_PAY_TO,
      tokens: ["usdc"],
    });

    // 0.01 USDC = 10000 (6 decimals)
    expect(result[0].price).toBe("10000");
  });

  it("sets payTo on all accepts", () => {
    const payTo = "0x1234567890abcdef1234567890abcdef12345678";
    const result = buildAccepts({
      price: "1",
      payTo,
    });

    expect(result.every((a) => a.payTo === payTo)).toBe(true);
  });
});

describe("kapyRouteConfig", () => {
  it("returns valid x402 route config", () => {
    const config = kapyRouteConfig({
      price: "1",
      payTo: DEFAULT_PAY_TO,
    });

    expect(config).toHaveProperty("accepts");
    expect(config).toHaveProperty("description");
    expect(config).toHaveProperty("mimeType");
    expect(config.accepts).toHaveLength(2);
    expect(config.mimeType).toBe("application/json");
  });

  it("uses custom description", () => {
    const config = kapyRouteConfig({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      description: "My premium API",
    });

    expect(config.description).toBe("My premium API");
  });

  it("uses custom mimeType", () => {
    const config = kapyRouteConfig({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      mimeType: "text/html",
    });

    expect(config.mimeType).toBe("text/html");
  });

  it("defaults to both tokens", () => {
    const config = kapyRouteConfig({
      price: "1",
      payTo: DEFAULT_PAY_TO,
    });

    expect(config.accepts).toHaveLength(2);
  });

  it("narrows to single token", () => {
    const config = kapyRouteConfig({
      price: "1",
      payTo: DEFAULT_PAY_TO,
      tokens: ["kapy"],
    });

    expect(config.accepts).toHaveLength(1);
  });
});