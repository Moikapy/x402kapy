import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* Hero — Parallel style: clean, two-tone, monospace labels */}
      <section className="py-[var(--space-120)]">
        <p className="mb-4 font-mono text-xs text-[var(--kapy-gold)]">
          x402 payment protocol
        </p>
        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          <span className="text-[var(--kapy-gold)]">x402</span>kapy
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          The marketplace for x402-powered APIs. Pay with{" "}
          <span className="font-mono font-medium text-[var(--kapy-gold)]">$KAPY</span>{" "}
          or{" "}
          <span className="font-mono font-medium text-[var(--kapy-blue)]">USDC</span>{" "}
          on Base. No accounts. No API keys. Just HTTP 402.
        </p>
        <div className="mt-8 flex gap-3">
          <Link
            href="/explore"
            className="inline-flex h-9 items-center justify-center rounded-md bg-[var(--kapy-gold)] px-4 font-mono text-xs font-bold uppercase text-white no-underline hover:bg-[var(--kapy-gold)]/90"
          >
            Explore Services →
          </Link>
          <Link
            href="/list"
            className="inline-flex h-9 items-center justify-center rounded-md border border-[var(--kapy-gold)]/40 px-4 font-mono text-xs font-medium uppercase text-[var(--kapy-gold)] no-underline hover:bg-[var(--kapy-gold)]/10"
          >
            List Service
          </Link>
        </div>
      </section>

      {/* How it works — Parallel style: numbered steps, monospace labels */}
      <section className="border-t border-border py-[var(--space-80)]">
        <p className="mb-6 font-mono text-xs text-muted-foreground">How it works</p>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <p className="mb-2 font-mono text-[11px] text-[var(--kapy-gold)]">01 / List</p>
            <h3 className="mb-2 text-base font-medium">Register your endpoint</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Set your price in KAPY, USDC, or both. Appears in the directory instantly.
            </p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[11px] text-[var(--kapy-gold)]">02 / Discover</p>
            <h3 className="mb-2 text-base font-medium">Get found by agents</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              AI agents and developers find your service via our Bazaar-compatible{" "}
              <code className="rounded bg-secondary px-1.5 py-0.5 font-mono text-xs text-primary">
                /discover
              </code>{" "}
              endpoint.
            </p>
          </div>
          <div>
            <p className="mb-2 font-mono text-[11px] text-[var(--kapy-gold)]">03 / Get paid</p>
            <h3 className="mb-2 text-base font-medium">Gasless. Frictionless.</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Buyer hits endpoint → 402 → pays via Permit2/EIP-3009 → gets response. No gas, no signup.
            </p>
          </div>
        </div>
      </section>

      {/* Tokens — Parallel style: data cards with monospace details */}
      <section className="border-t border-border py-[var(--space-80)]">
        <p className="mb-6 font-mono text-xs text-muted-foreground">Supported tokens</p>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-[var(--kapy-gold)]/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">🪙</span>
                <CardTitle className="font-mono text-base text-[var(--kapy-gold)]">$KAPY</CardTitle>
              </div>
              <CardDescription>
                Flaunch.gg meme coin on Base. The x402kapy native token.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 font-mono text-[11px] text-muted-foreground">
              <div className="flex justify-between border-b border-border/50 py-1">
                <span>address</span>
                <span className="text-foreground">0xb092...b1CA</span>
              </div>
              <div className="flex justify-between border-b border-border/50 py-1">
                <span>decimals</span>
                <span className="text-foreground">18</span>
              </div>
              <div className="flex justify-between py-1">
                <span>transfer</span>
                <span className="text-foreground">Permit2</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-[var(--kapy-blue)]/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xl">💵</span>
                <CardTitle className="font-mono text-base text-[var(--kapy-blue)]">USDC</CardTitle>
              </div>
              <CardDescription>
                Stablecoin on Base. Dollar-denominated pricing via EIP-3009.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 font-mono text-[11px] text-muted-foreground">
              <div className="flex justify-between border-b border-border/50 py-1">
                <span>address</span>
                <span className="text-foreground">0x8335...2913</span>
              </div>
              <div className="flex justify-between border-b border-border/50 py-1">
                <span>decimals</span>
                <span className="text-foreground">6</span>
              </div>
              <div className="flex justify-between py-1">
                <span>transfer</span>
                <span className="text-foreground">EIP-3009</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Start — Parallel style: monospace code block */}
      <section className="border-t border-border py-[var(--space-80)]">
        <p className="mb-6 font-mono text-xs text-muted-foreground">Quick start</p>
        <Card>
          <CardContent className="p-0">
            <div className="flex items-center justify-between border-b border-border px-4 py-2">
              <span className="font-mono text-[11px] text-muted-foreground">terminal</span>
            </div>
            <pre className="overflow-x-auto bg-black/50 p-4 font-mono text-xs text-[var(--kapy-green)]">
{`npm install x402kapy @x402/next @x402/core @x402/evm

// app/api/premium/route.ts
import { withX402 } from "@x402/next";
import { x402ResourceServer, FacilitatorClient } from "@x402/core";
import { ExactEvmScheme } from "@x402/evm";
import { kapyRoute, kapySchemes, BASE_MAINNET } from "x402kapy";

const facilitator = new FacilitatorClient({ url: "https://facilitator.x402.org" });
const server = new x402ResourceServer(facilitator)
  .register(...kapySchemes(new ExactEvmScheme()));

export const GET = withX402(handler, kapyRoute({
    price: "1",         // 1 KAPY or 1 USDC
    tokens: "both",
  }), server);`
}
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}