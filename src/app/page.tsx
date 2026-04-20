import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {/* Hero */}
      <section className="mb-20 text-center">
        <div className="mb-6 text-6xl">🐉</div>
        <h1 className="mb-4 text-5xl font-black tracking-tight">
          <span className="text-[var(--kapy-gold)]">x402</span>kapy
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-muted-foreground">
          The marketplace for x402-powered APIs. List your services. Pay with{" "}
          <span className="font-semibold text-[var(--kapy-gold)]">$KAPY</span>{" "}
          or{" "}
          <span className="font-semibold text-[var(--kapy-blue)]">USDC</span>{" "}
          on Base. No accounts. No API keys. Just HTTP 402.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/explore" className={cn(buttonVariants({ size: "lg" }))}>
            Explore Services →
          </Link>
          <Link
            href="/list"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "border-[var(--kapy-gold)] text-[var(--kapy-gold)] hover:bg-[var(--kapy-gold)]/10")}
          >
            List Your Service
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mb-20">
        <h2 className="mb-8 text-center text-2xl font-bold">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">📮</div>
              <CardTitle>List Your API</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Register your x402-protected endpoint. Set your price in KAPY,
                USDC, or both. It appears in the directory instantly.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">🔍</div>
              <CardTitle>Get Discovered</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Developers and AI agents find your service via our Bazaar-compatible{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-xs text-primary">
                  /discover
                </code>{" "}
                endpoint.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <div className="mb-2 text-3xl">💰</div>
              <CardTitle>Get Paid</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Buyers hit your endpoint, get a 402, pay with KAPY or USDC via
                Permit2/EIP-3009, and get the response. Gasless. Frictionless.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Tokens */}
      <section className="mb-20">
        <h2 className="mb-8 text-center text-2xl font-bold">Supported Tokens</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="border-[var(--kapy-gold)]/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="text-2xl">🪙</span>
                <CardTitle className="text-[var(--kapy-gold)]">$KAPY</CardTitle>
              </div>
              <CardDescription>
                The native token of the x402kapy ecosystem. Flaunch.gg meme coin on Base.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 font-mono text-xs text-muted-foreground">
              <p><span className="text-foreground">Address:</span> 0xb092...b1CA</p>
              <p><span className="text-foreground">Decimals:</span> 18</p>
              <p><span className="text-foreground">Transfer:</span> Permit2</p>
            </CardContent>
          </Card>
          <Card className="border-[var(--kapy-blue)]/40">
            <CardHeader>
              <div className="flex items-center gap-3">
                <span className="text-2xl">💵</span>
                <CardTitle className="text-[var(--kapy-blue)]">USDC</CardTitle>
              </div>
              <CardDescription>
                Stablecoin standard on Base. Perfect for dollar-denominated API pricing via EIP-3009.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-1 font-mono text-xs text-muted-foreground">
              <p><span className="text-foreground">Address:</span> 0x8335...2913</p>
              <p><span className="text-foreground">Decimals:</span> 6</p>
              <p><span className="text-foreground">Transfer:</span> EIP-3009</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Start */}
      <section>
        <h2 className="mb-8 text-center text-2xl font-bold">Quick Start</h2>
        <Card>
          <CardContent className="pt-6">
            <p className="mb-3 text-sm text-muted-foreground">
              Install the SDK and protect your API with KAPY payments in 3 lines:
            </p>
            <pre className="overflow-x-auto rounded-lg bg-black p-4 text-sm text-[var(--kapy-green)]">
{`npm install x402kapy @x402/next @x402/core @x402/evm

// Your API route (Next.js)
import { withX402 } from "@x402/next";
import { kapyRouteConfig } from "x402kapy";

export const GET = withX402(handler, kapyRouteConfig({
  price: "1",         // 1 KAPY
  payTo: "0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d",
  tokens: ["kapy", "usdc"],
}), server);`}
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}