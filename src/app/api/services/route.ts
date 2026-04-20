import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { services } from "@/db/schema";
import { eq, like, desc, and, or } from "drizzle-orm";
import { generateId } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const search = url.searchParams.get("q") ?? "";
  const category = url.searchParams.get("category") ?? "";
  const token = url.searchParams.get("token") ?? "";
  const limit = Math.min(parseInt(url.searchParams.get("limit") ?? "50"), 100);
  const offset = parseInt(url.searchParams.get("offset") ?? "0");

  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    const conditions = [eq(services.status, "active")];

    if (search) {
      conditions.push(
        or(
          like(services.name, `%${search}%`),
          like(services.description, `%${search}%`),
          like(services.tags, `%${search}%`)
        )!
      );
    }
    if (category) {
      conditions.push(eq(services.category, category));
    }
    if (token) {
      conditions.push(like(services.acceptsTokens, `%${token}%`));
    }

    const results = await db
      .select()
      .from(services)
      .where(and(...conditions))
      .orderBy(desc(services.createdAt))
      .limit(limit)
      .offset(offset);

    return NextResponse.json({ services: results, total: results.length });
  } catch (err) {
    console.error("Failed to list services:", err);
    return NextResponse.json(
      { error: "Failed to list services" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      name,
      description,
      endpoint,
      method = "GET",
      category = "api",
      mimeType = "application/json",
      payTo,
      network = "eip155:8453",
      kapyPrice,
      usdcPrice,
      acceptsTokens = "kapy,usdc",
      homepage,
      author,
      authorAddress,
      tags,
    } = body;

    if (!name || !description || !endpoint || !payTo) {
      return NextResponse.json(
        { error: "name, description, endpoint, and payTo are required" },
        { status: 400 }
      );
    }

    if (!kapyPrice && !usdcPrice) {
      return NextResponse.json(
        { error: "At least one of kapyPrice or usdcPrice is required" },
        { status: 400 }
      );
    }

    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    const id = generateId();
    const now = new Date().toISOString();

    await db.insert(services).values({
      id,
      name,
      description,
      endpoint,
      method,
      category,
      mimeType,
      payTo,
      network,
      kapyPrice: kapyPrice ?? null,
      usdcPrice: usdcPrice ?? null,
      acceptsTokens,
      homepage: homepage ?? null,
      author: author ?? null,
      authorAddress: authorAddress ?? null,
      tags: tags ?? null,
      status: "active",
      createdAt: now,
      updatedAt: now,
    });

    return NextResponse.json({ id, status: "created" }, { status: 201 });
  } catch (err) {
    console.error("Failed to create service:", err);
    return NextResponse.json(
      { error: "Failed to create service" },
      { status: 500 }
    );
  }
}