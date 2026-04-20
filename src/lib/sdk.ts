/**
 * x402kapy SDK Core
 *
 * Pre-configured x402 payment middleware for KAPY + USDC on Base.
 * Wraps @x402/next with KAPY token defaults.
 */

import { KAPY_TOKEN, USDC_BASE, BASE_MAINNET, BASE_SEPOLIA } from "./tokens";

export type TokenType = "kapy" | "usdc";

export interface KapyPaymentConfig {
  /** Price in human-readable units (e.g., "1" for 1 KAPY, "$0.01" for USDC) */
  price: string;
  /** Wallet address to receive payments */
  payTo: string;
  /** Which tokens to accept */
  tokens?: TokenType[];
  /** Use testnet (Base Sepolia) instead of mainnet */
  testnet?: boolean;
  /** Description of the resource */
  description?: string;
  /** MIME type of the response */
  mimeType?: string;
}

interface AcceptsConfig {
  scheme: string;
  price: string;
  network: string;
  payTo: string;
  asset: string;
  extra?: {
    name: string;
    version: string;
  };
}

export function buildAccepts(config: KapyPaymentConfig): AcceptsConfig[] {
  const network = config.testnet ? BASE_SEPOLIA : BASE_MAINNET;
  const tokens = config.tokens ?? ["kapy", "usdc"];
  const accepts: AcceptsConfig[] = [];

  for (const token of tokens) {
    if (token === "kapy") {
      // KAPY uses Permit2 (standard ERC-20 fallback)
      const kapyPrice = config.price.startsWith("$")
        ? config.price
        : parseKapyAmount(config.price);
      accepts.push({
        scheme: "exact",
        price: kapyPrice,
        network,
        payTo: config.payTo,
        asset: KAPY_TOKEN.address,
        extra: {
          name: KAPY_TOKEN.eip712.name,
          version: KAPY_TOKEN.eip712.version,
        },
      });
    }

    if (token === "usdc") {
      // USDC uses EIP-3009 on Base
      const usdcPrice = config.price.startsWith("$")
        ? config.price
        : parseUsdcAmount(config.price);
      accepts.push({
        scheme: "exact",
        price: usdcPrice,
        network,
        payTo: config.payTo,
        asset: USDC_BASE.address,
        extra: {
          name: USDC_BASE.eip712.name,
          version: USDC_BASE.eip712.version,
        },
      });
    }
  }

  return accepts;
}

function parseKapyAmount(price: string): string {
  if (price.startsWith("$")) return price;
  const num = parseFloat(price);
  return (num * 10 ** KAPY_TOKEN.decimals)
    .toLocaleString("fullwide", { useGrouping: false });
}

function parseUsdcAmount(price: string): string {
  if (price.startsWith("$")) return price;
  const num = parseFloat(price);
  return (num * 10 ** USDC_BASE.decimals)
    .toLocaleString("fullwide", { useGrouping: false });
}

/**
 * Build x402 route config for a KAPY+USDC protected endpoint.
 *
 * Usage with @x402/next:
 * ```ts
 * import { withX402 } from "@x402/next";
 * import { kapyRouteConfig } from "x402kapy";
 *
 * export const GET = withX402(handler, kapyRouteConfig({
 *   price: "1",
 *   payTo: "0xYourWallet",
 * }), server);
 * ```
 */
export function kapyRouteConfig(config: KapyPaymentConfig) {
  return {
    accepts: buildAccepts(config),
    description: config.description ?? "x402kapy protected endpoint",
    mimeType: config.mimeType ?? "application/json",
  };
}

export { KAPY_TOKEN, USDC_BASE, BASE_MAINNET, BASE_SEPOLIA };