import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    const result = await db
      .select()
      .from(services)
      .where(eq(services.id, id))
      .limit(1);

    if (!result.length) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ service: result[0] });
  } catch (err) {
    console.error("Failed to get service:", err);
    return NextResponse.json({ error: "Failed to get service" }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    const existing = await db
      .select()
      .from(services)
      .where(eq(services.id, id))
      .limit(1);

    if (!existing.length) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    const updates: Record<string, unknown> = { updatedAt: new Date().toISOString() };
    const allowedFields = [
      "name", "description", "endpoint", "method", "category", "mimeType",
      "payTo", "network", "kapyPrice", "usdcPrice", "acceptsTokens",
      "homepage", "author", "tags", "status",
    ];

    for (const field of allowedFields) {
      if (body[field] !== undefined) updates[field] = body[field];
    }

    await db.update(services).set(updates).where(eq(services.id, id));

    return NextResponse.json({ id, status: "updated" });
  } catch (err) {
    console.error("Failed to update service:", err);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const { getCloudflareContext } = require("@opennextjs/cloudflare");
    const ctx = getCloudflareContext();
    const db = getDb(ctx.env.DB);

    // Soft delete
    await db
      .update(services)
      .set({ status: "deleted", updatedAt: new Date().toISOString() })
      .where(eq(services.id, id));

    return NextResponse.json({ id, status: "deleted" });
  } catch (err) {
    console.error("Failed to delete service:", err);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}