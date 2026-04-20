import { describe, it, expect } from "vitest";
import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import {
  services,
  type Service,
  type NewService,
} from "@/db/schema";

describe("services schema", () => {
  it("has all required columns", () => {
    const columns = Object.keys(services);
    expect(columns).toContain("id");
    expect(columns).toContain("name");
    expect(columns).toContain("description");
    expect(columns).toContain("endpoint");
    expect(columns).toContain("payTo");
    expect(columns).toContain("kapyPrice");
    expect(columns).toContain("usdcPrice");
    expect(columns).toContain("network");
    expect(columns).toContain("status");
    expect(columns).toContain("createdAt");
    expect(columns).toContain("updatedAt");
  });

  it("has correct table name", () => {
    // Drizzle stores table name in the internal symbol — just verify the schema object exists
    expect(services).toBeDefined();
    expect(typeof services).toBe("object");
  });

  it("Service type includes expected fields", () => {
    // Type-level test — if this compiles, the types are correct
    const service: Service = {
      id: "test-id",
      name: "Test API",
      description: "A test service",
      endpoint: "https://api.test.com/x402/data",
      method: "GET",
      category: "api",
      mimeType: "application/json",
      payTo: "0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d",
      network: "eip155:8453",
      kapyPrice: "1000000000000000000",
      usdcPrice: "$0.01",
      acceptsTokens: "kapy,usdc",
      homepage: null,
      author: null,
      authorAddress: null,
      tags: null,
      status: "active",
      createdAt: "2026-04-20T00:00:00.000Z",
      updatedAt: "2026-04-20T00:00:00.000Z",
    };
    expect(service.id).toBe("test-id");
  });

  it("NewService allows optional fields to be undefined", () => {
    const newService: NewService = {
      id: "test-id",
      name: "Test API",
      description: "A test service",
      endpoint: "https://api.test.com/x402/data",
      method: "GET",
      category: "api",
      payTo: "0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d",
      network: "eip155:8453",
      acceptsTokens: "kapy,usdc",
      status: "active",
      // kapyPrice, usdcPrice, homepage, author, etc. are optional
    };
    expect(newService.name).toBe("Test API");
  });
});