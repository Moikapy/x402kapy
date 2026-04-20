import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const services = sqliteTable("services", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  endpoint: text("endpoint").notNull(),
  method: text("method").notNull().default("GET"),
  category: text("category").notNull().default("api"),
  mimeType: text("mime_type").default("application/json"),
  payTo: text("pay_to").notNull(),
  network: text("network").notNull().default("eip155:8453"),

  // KAPY pricing (atomic units, 18 decimals)
  kapyPrice: text("kapy_price"),
  // USDC pricing (atomic units, 6 decimals) or dollar string
  usdcPrice: text("usdc_price"),

  // Token config for x402
  acceptsTokens: text("accepts_tokens").notNull().default("kapy,usdc"),

  // Service metadata
  homepage: text("homepage"),
  author: text("author"),
  authorAddress: text("author_address"),
  tags: text("tags"),

  // Status
  status: text("status").notNull().default("active"),

  // Timestamps
  createdAt: text("created_at").notNull().$defaultFn(() => new Date().toISOString()),
  updatedAt: text("updated_at").notNull().$defaultFn(() => new Date().toISOString()),
});

export type Service = typeof services.$inferSelect;
export type NewService = typeof services.$inferInsert;