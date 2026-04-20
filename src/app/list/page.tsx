"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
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
      kapyPrice: (fd.get("kapyPrice") as string) || null,
      usdcPrice: (fd.get("usdcPrice") as string) || null,
      acceptsTokens: [
        fd.get("kapyPrice") ? "kapy" : "",
        fd.get("usdcPrice") ? "usdc" : "",
      ]
        .filter(Boolean)
        .join(",") || "kapy,usdc",
      homepage: (fd.get("homepage") as string) || null,
      author: (fd.get("author") as string) || null,
      authorAddress: (fd.get("authorAddress") as string) || null,
      tags: (fd.get("tags") as string) || null,
    };

    try {
      const res = await fetch("/api/services", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = (await res.json()) as { id?: string; error?: string };
      setResult(data);
    } catch {
      setResult({ error: "Request failed" });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <h1 className="mb-2 text-3xl font-bold">List Your Service</h1>
      <p className="mb-8 text-sm text-muted-foreground">
        Register your x402-protected API endpoint. Buyers and AI agents will
        discover it via <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-primary">/discover</code>.
      </p>

      {result?.id && (
        <Card className="mb-6 border-green-500/50">
          <CardContent className="pt-6">
            ✅ Service created!{" "}
            <a href={`/service/${result.id}`} className="text-primary hover:underline">
              View listing →
            </a>
          </CardContent>
        </Card>
      )}
      {result?.error && (
        <Card className="mb-6 border-destructive/50">
          <CardContent className="pt-6 text-destructive">
            ❌ {result.error}
          </CardContent>
        </Card>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Required fields */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Service Info</CardTitle>
            <CardDescription>Basic details about your API</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Service Name *</Label>
              <Input id="name" name="name" required placeholder="My Premium API" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description *</Label>
              <Textarea
                id="description"
                name="description"
                required
                rows={3}
                placeholder="What does your API do? What does the buyer get?"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endpoint">Endpoint URL *</Label>
              <Input
                id="endpoint"
                name="endpoint"
                required
                placeholder="https://api.example.com/x402/data"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="method">HTTP Method</Label>
                <Select name="method" defaultValue="GET">
                  <SelectTrigger id="method">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="GET">GET</SelectItem>
                    <SelectItem value="POST">POST</SelectItem>
                    <SelectItem value="PUT">PUT</SelectItem>
                    <SelectItem value="PATCH">PATCH</SelectItem>
                    <SelectItem value="DELETE">DELETE</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" defaultValue="api">
                  <SelectTrigger id="category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Payment config */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Payment Configuration</CardTitle>
            <CardDescription>
              Set your KAPY and/or USDC pricing. At least one is required.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="payTo">Receiving Wallet Address *</Label>
              <Input
                id="payTo"
                name="payTo"
                required
                placeholder="0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="kapyPrice">
                  <Badge variant="outline" className="border-[var(--kapy-gold)]/50 text-[var(--kapy-gold)] mr-1">
                    🪙 KAPY
                  </Badge>
                  Price
                </Label>
                <Input
                  id="kapyPrice"
                  name="kapyPrice"
                  placeholder="1000000000000000000 = 1 KAPY"
                />
                <p className="text-xs text-muted-foreground">
                  Atomic units (18 decimals). Leave blank to skip.
                </p>
              </div>
              <div className="space-y-2">
                <Label htmlFor="usdcPrice">
                  <Badge variant="outline" className="border-[var(--kapy-blue)]/50 text-[var(--kapy-blue)] mr-1">
                    💵 USDC
                  </Badge>
                  Price
                </Label>
                <Input
                  id="usdcPrice"
                  name="usdcPrice"
                  placeholder="$0.01 or 10000 (6 decimals)"
                />
                <p className="text-xs text-muted-foreground">
                  Use $ prefix for dollar amounts.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Optional metadata */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Optional Metadata</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="mimeType">MIME Type</Label>
              <Input id="mimeType" name="mimeType" defaultValue="application/json" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="homepage">Homepage</Label>
              <Input id="homepage" name="homepage" placeholder="https://example.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="author">Author Name</Label>
                <Input id="author" name="author" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="authorAddress">Author Wallet</Label>
                <Input id="authorAddress" name="authorAddress" placeholder="0x..." />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input id="tags" name="tags" placeholder="ai, weather, data" />
            </div>
          </CardContent>
        </Card>

        <Button type="submit" className="w-full" size="lg" disabled={submitting}>
          {submitting ? "Submitting..." : "List Service 🚀"}
        </Button>
      </form>
    </div>
  );
}