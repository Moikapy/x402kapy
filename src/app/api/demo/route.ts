import { NextRequest, NextResponse } from "next/server";
import { withX402 } from "@x402/next";
import { x402ResourceServer, HTTPFacilitatorClient } from "@x402/core/server";
import { registerExactEvmScheme } from "@x402/evm/exact/server";
import { getAuthHeaders } from "@coinbase/cdp-sdk/auth";
import { kapyRoute, DEFAULT_PAY_TO, BASE_MAINNET } from "x402kapy";

/**
 * x402 payment-gated demo endpoint.
 * GET /api/demo — returns data after payment.
 * Costs $0.01 USDC or 1 KAPY on Base mainnet.
 *
 * Uses Coinbase CDP facilitator for payment verification & settlement.
 */

function getEnv() {
  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    return {
      CDP_CLIENT_ID: (ctx.env?.CDP_CLIENT_ID as string) ?? "",
      CDP_CLIENT_SECRET: (ctx.env?.CDP_CLIENT_SECRET as string) ?? "",
    };
  } catch (e) {
    return {
      CDP_CLIENT_ID: process.env.CDP_CLIENT_ID ?? "",
      CDP_CLIENT_SECRET: process.env.CDP_CLIENT_SECRET ?? "",
    };
  }
}

async function createServer(): Promise<x402ResourceServer> {
  const env = getEnv();

  if (!env.CDP_CLIENT_ID || !env.CDP_CLIENT_SECRET) {
    throw new Error("CDP API keys not configured");
  }

  const facilitator = new HTTPFacilitatorClient({
    url: "https://api.cdp.coinbase.com/platform/v2/x402",
    createAuthHeaders: async () => {
      try {
        const [verifyHeaders, settleHeaders, supportedHeaders] = await Promise.all([
          getAuthHeaders({
            apiKeyId: env.CDP_CLIENT_ID,
            apiKeySecret: env.CDP_CLIENT_SECRET,
            requestMethod: "POST",
            requestHost: "api.cdp.coinbase.com",
            requestPath: "/platform/v2/x402/verify",
          }),
          getAuthHeaders({
            apiKeyId: env.CDP_CLIENT_ID,
            apiKeySecret: env.CDP_CLIENT_SECRET,
            requestMethod: "POST",
            requestHost: "api.cdp.coinbase.com",
            requestPath: "/platform/v2/x402/settle",
          }),
          getAuthHeaders({
            apiKeyId: env.CDP_CLIENT_ID,
            apiKeySecret: env.CDP_CLIENT_SECRET,
            requestMethod: "GET",
            requestHost: "api.cdp.coinbase.com",
            requestPath: "/platform/v2/x402/supported",
          }),
        ]);

        return {
          verify: verifyHeaders,
          settle: settleHeaders,
          supported: supportedHeaders,
        };
      } catch (e) {
        return { verify: {}, settle: {}, supported: {} };
      }
    },
  });

  const server = new x402ResourceServer(facilitator);
  registerExactEvmScheme(server, { networks: [BASE_MAINNET] });

  await server.initialize();
  return server;
}

async function handler(request: NextRequest) {
  return NextResponse.json({
    service: "x402kapy demo",
    data: {
      temperature: 72,
      condition: "sunny",
      location: "Base mainnet",
      humidity: 45,
      wind: { speed: 8, direction: "NE" },
    },
    paid: true,
    network: BASE_MAINNET,
  });
}

export async function GET(request: NextRequest) {
  try {
    const server = await createServer();
    const wrapped = withX402(
      handler,
      kapyRoute({
        price: "$0.01",
        payTo: DEFAULT_PAY_TO,
        tokens: "both",
        description: "Demo weather data — $0.01 USDC or 1 KAPY on Base",
      }),
      server,
    );
    return wrapped(request);
  } catch (e) {
    return NextResponse.json(
      { error: "Payment setup failed", details: String(e) },
      { status: 500 },
    );
  }
}