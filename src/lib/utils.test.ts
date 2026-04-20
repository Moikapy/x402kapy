import { describe, it, expect } from "vitest";
import { generateId, parseTokenAmount, formatTokenAmount, truncateAddress, timeAgo } from "@/lib/utils";

describe("generateId", () => {
  it("returns a UUID-like string", () => {
    const id = generateId();
    expect(id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/
    );
  });

  it("generates unique IDs", () => {
    const ids = new Set(Array.from({ length: 100 }, () => generateId()));
    expect(ids.size).toBe(100);
  });
});

describe("parseTokenAmount", () => {
  it("passes dollar strings through unchanged", () => {
    expect(parseTokenAmount("$0.01", 6)).toBe("$0.01");
    expect(parseTokenAmount("$1.00", 6)).toBe("$1.00");
  });

  it("converts human-readable to atomic units (18 decimals)", () => {
    const result = parseTokenAmount("1", 18);
    expect(result).toBe("1000000000000000000");
  });

  it("converts human-readable to atomic units (6 decimals)", () => {
    const result = parseTokenAmount("0.01", 6);
    expect(result).toBe("10000");
  });

  it("handles large amounts", () => {
    const result = parseTokenAmount("1000", 18);
    expect(result).toBe("1000000000000000000000");
  });

  it("throws on invalid input", () => {
    expect(() => parseTokenAmount("abc", 18)).toThrow();
    expect(() => parseTokenAmount("", 18)).toThrow();
  });
});

describe("formatTokenAmount", () => {
  it("formats 1 KAPY (18 decimals)", () => {
    expect(formatTokenAmount("1000000000000000000", 18)).toBe("1");
  });

  it("formats fractional KAPY", () => {
    expect(formatTokenAmount("1500000000000000000", 18)).toBe("1.5");
  });

  it("formats USDC (6 decimals)", () => {
    expect(formatTokenAmount("10000", 6)).toBe("0.01");
  });

  it("formats 1 USDC", () => {
    expect(formatTokenAmount("1000000", 6)).toBe("1");
  });

  it("formats zero", () => {
    expect(formatTokenAmount("0", 18)).toBe("0");
  });
});

describe("truncateAddress", () => {
  it("truncates a full address", () => {
    expect(
      truncateAddress("0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d")
    ).toBe("0xc406...110d");
  });

  it("handles short strings gracefully", () => {
    // Short strings are returned as-is, no truncation
    expect(truncateAddress("0x1234")).toBe("0x1234");
  });
});

describe("timeAgo", () => {
  it("returns 'just now' for recent dates", () => {
    expect(timeAgo(new Date().toISOString())).toBe("just now");
  });

  it("returns minutes ago", () => {
    const fiveMinAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
    expect(timeAgo(fiveMinAgo)).toBe("5m ago");
  });

  it("returns hours ago", () => {
    const twoHoursAgo = new Date(Date.now() - 2 * 3600 * 1000).toISOString();
    expect(timeAgo(twoHoursAgo)).toBe("2h ago");
  });

  it("returns days ago", () => {
    const threeDaysAgo = new Date(Date.now() - 3 * 86400 * 1000).toISOString();
    expect(timeAgo(threeDaysAgo)).toBe("3d ago");
  });
});