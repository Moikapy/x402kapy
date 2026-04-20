"use client";

import { useState } from "react";
import { CATEGORIES } from "@/lib/tokens";

export default function ListPage() {
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{ id?: string; error?: string } | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setResult(null);

    const fd = new FormData(e.currentTarget);
    const body = {
      name: fd.get("name") as string,
      description: fd.get("description") as string,
      endpoint: fd.get("endpoint") as string,
      method: fd.get("method") as string,
      category: fd.get("category") as string,
      mimeType: fd.get("mimeType") as string,
      payTo: fd.get("payTo") as string,
      network: "eip155:8453",
      kapyPrice: fd.get("kapyPrice") as string || null,
      usdcPrice: fd.get("usdcPrice") as string || null,
      acceptsTokens: [
        fd.get("kapyPrice") ? "kapy" : "",
        fd.get("usdcPrice") ? "usdc" : "",
      ].filter(Boolean).join(",") || "kapy,usdc",
      homepage: fd.get("homepage") as string || null,
      author: fd.get("author") as string || null,
      authorAddress: fd.get("authorAddress") as string || null,
      tags: fd.get("tags") as string || null,
    };

    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      setResult(data);
    } catch (err) {
      setResult({ error: "Request failed" });
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "w-full rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-dark)] px-4 py-2 text-sm text-white placeholder:text-[var(--kapy-muted)] focus:border-[var(--kapy-accent)] focus:outline-none";
  const labelCls = "mb-1 block text-xs font-medium text-[var(--kapy-muted)]";

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold">List Your Service</h1>
      <p className="mb-8 text-sm text-[var(--kapy-muted)]">
        Register your x402-protected API endpoint. Buyers and AI agents will
        discover it via <code className="text-[var(--kapy-accent)]">/discover</code>.
      </p>

      {result?.id && (
        <div className="mb-6 rounded-lg border border-[var(--kapy-green)] bg-[var(--kapy-dark)] p-4 text-sm">
          ✅ Service created!{" "}
          <a href={`/service/${result.id}`} className="text-[var(--kapy-accent)]">
            View listing →
          </a>
        </div>
      )}
      {result?.error && (
        <div className="mb-6 rounded-lg border border-red-500 bg-[var(--kapy-dark)] p-4 text-sm text-red-400">
          ❌ {result.error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Required fields */}
        <div>
          <label className={labelCls}>Service Name *</label>
          <input name="name" required placeholder="My Premium API" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Description *</label>
          <textarea
            name="description"
            required
            rows={3}
            placeholder="What does your API do? What does the buyer get?"
            className={inputCls}
          />
        </div>
        <div>
          <label className={labelCls}>Endpoint URL *</label>
          <input
            name="endpoint"
            required
            placeholder="https://api.example.com/x402/data"
            className={inputCls}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className={labelCls}>HTTP Method</label>
            <select name="method" className={inputCls}>
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>PATCH</option>
              <option>DELETE</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Category</label>
            <select name="category" className={inputCls}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Payment config */}
        <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-4">
          <h3 className="mb-3 text-sm font-bold">Payment Configuration</h3>
          <div className="mb-4">
            <label className={labelCls}>Receiving Wallet Address *</label>
            <input
              name="payTo"
              required
              placeholder="0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d"
              className={inputCls}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className={labelCls}>🪙 KAPY Price (atomic units, 18 decimals)</label>
              <input
                name="kapyPrice"
                placeholder="1000000000000000000 = 1 KAPY"
                className={inputCls}
              />
              <p className="mt-1 text-xs text-[var(--kapy-muted)]">
               Leave blank to not accept KAPY
              </p>
            </div>
            <div>
              <label className={labelCls}>💵 USDC Price</label>
              <input
                name="usdcPrice"
                placeholder="$0.01 or 10000 (6 decimals)"
                className={inputCls}
              />
              <p className="mt-1 text-xs text-[var(--kapy-muted)]">
                Use $ prefix for dollar amounts
              </p>
            </div>
          </div>
        </div>

        {/* Optional metadata */}
        <details className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)]">
          <summary className="cursor-pointer p-4 text-sm font-bold">
            Optional Metadata
          </summary>
          <div className="space-y-4 p-4 pt-0">
            <div>
              <label className={labelCls}>MIME Type</label>
              <input name="mimeType" defaultValue="application/json" className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Homepage</label>
              <input name="homepage" placeholder="https://example.com" className={inputCls} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelCls}>Author Name</label>
                <input name="author" placeholder="Your name" className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Author Wallet</label>
                <input name="authorAddress" placeholder="0x..." className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Tags (comma separated)</label>
              <input name="tags" placeholder="ai, weather, data" className={inputCls} />
            </div>
          </div>
        </details>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-[var(--kapy-accent)] px-6 py-3 text-sm font-bold text-white disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "List Service 🚀"}
        </button>
      </form>
    </div>
  );
}