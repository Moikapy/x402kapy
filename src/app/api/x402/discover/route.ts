import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { services } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { KAPY_TOKEN, USDC_BASE, BASE_MAINNET } from "@/lib/tokens";

/**
 * x402 Bazaar-compatible discovery endpoint.
 * GET /api/x402/discover — returns all listed services in Bazaar resource format.
 */
export async function GET(request: NextRequest) {
  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    const listings = await db
      .select()
      .from(services)
      .where(eq(services.status, "active"));

    const resources = listings.map((s) => {
      const accepts: Record<string, unknown>[] = [];

      if (s.kapyPrice) {
        accepts.push({
          scheme: "exact",
          maxAmountRequired: s.kapyPrice,
          maxTimeoutSeconds: 60,
          asset: KAPY_TOKEN.address,
          network: BASE_MAINNET,
          payTo: s.payTo,
          description: s.description,
          mimeType: s.mimeType ?? "application/json",
          extra: {
            name: KAPY_TOKEN.eip712.name,
            version: KAPY_TOKEN.eip712.version,
          },
          outputSchema: {
            input: { method: s.method, type: "http" },
            output: null,
          },
        });
      }

      if (s.usdcPrice) {
        accepts.push({
          scheme: "exact",
          maxAmountRequired: s.usdcPrice,
          maxTimeoutSeconds: 60,
          asset: USDC_BASE.address,
          network: BASE_MAINNET,
          payTo: s.payTo,
          description: s.description,
          mimeType: s.mimeType ?? "application/json",
          extra: {
            name: USDC_BASE.eip712.name,
            version: USDC_BASE.eip712.version,
          },
          outputSchema: {
            input: { method: s.method, type: "http" },
            output: null,
          },
        });
      }

      return {
        resource: s.endpoint,
        type: "http",
        x402Version: 2,
        lastUpdated: s.updatedAt,
        metadata: {
          id: s.id,
          name: s.name,
          category: s.category,
          author: s.author,
          homepage: s.homepage,
          tags: s.tags,
        },
        accepts,
      };
    });

    return NextResponse.json({ items: resources });
  } catch (err) {
    console.error("Discovery failed:", err);
    return NextResponse.json({ error: "Discovery failed" }, { status: 500 });
  }
}