import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      {/* Hero */}
      <section className="mb-20 text-center">
        <div className="mb-6 text-6xl">🐉</div>
        <h1 className="mb-4 text-5xl font-black tracking-tight">
          <span className="text-[var(--kapy-gold)]">x402</span>kapy
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-[var(--kapy-muted)]">
          The marketplace for x402-powered APIs. List your services. Pay with{" "}
          <span className="font-semibold text-[var(--kapy-gold)]">$KAPY</span>{" "}
          or{" "}
          <span className="font-semibold text-[var(--kapy-blue)]">USDC</span>{" "}
          on Base. No accounts. No API keys. Just HTTP 402.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/explore"
            className="rounded-lg bg-[var(--kapy-accent)] px-6 py-3 text-sm font-bold text-white no-underline hover:opacity-90"
          >
            Explore Services →
          </Link>
          <Link
            href="/list"
            className="rounded-lg border border-[var(--kapy-gold)] px-6 py-3 text-sm font-bold text-[var(--kapy-gold)] no-underline hover:bg-[var(--kapy-card)]"
          >
            List Your Service
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="mb-20">
        <h2 className="mb-8 text-center text-2xl font-bold">How It Works</h2>
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-6">
            <div className="mb-3 text-3xl">📮</div>
            <h3 className="mb-2 font-bold">1. List Your API</h3>
            <p className="text-sm text-[var(--kapy-muted)]">
              Register your x402-protected endpoint. Set your price in KAPY,
              USDC, or both. It appears in the directory instantly.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-6">
            <div className="mb-3 text-3xl">🔍</div>
            <h3 className="mb-2 font-bold">2. Get Discovered</h3>
            <p className="text-sm text-[var(--kapy-muted)]">
              Developers and AI agents find your service via our Bazaar-compatible{" "}
              <code className="text-[var(--kapy-accent)]">/discover</code>{" "}
              endpoint. No API keys needed.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-6">
            <div className="mb-3 text-3xl">💰</div>
            <h3 className="mb-2 font-bold">3. Get Paid</h3>
            <p className="text-sm text-[var(--kapy-muted)]">
              Buyers hit your endpoint, get a 402, pay with KAPY or USDC via
              Permit2/EIP-3009, and get the response. Gasless. Frictionless.
            </p>
          </div>
        </div>
      </section>

      {/* Token Info */}
      <section className="mb-20">
        <h2 className="mb-8 text-center text-2xl font-bold">Supported Tokens</h2>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-[var(--kapy-gold)] bg-[var(--kapy-card)] p-6">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-2xl">🪙</span>
              <h3 className="text-xl font-bold text-[var(--kapy-gold)]">
                $KAPY
              </h3>
            </div>
            <p className="mb-4 text-sm text-[var(--kapy-muted)]">
              The native token of the x402kapy ecosystem. Flaunch.gg meme coin
              on Base.
            </p>
            <div className="space-y-1 text-xs font-mono text-[var(--kapy-muted)]">
              <p>
                <span className="text-[var(--kapy-text)]">Address:</span>{" "}
                0xb092...b1CA
              </p>
              <p>
                <span className="text-[var(--kapy-text)]">Decimals:</span> 18
              </p>
              <p>
                <span className="text-[var(--kapy-text)]">Transfer:</span>{" "}
                Permit2
              </p>
            </div>
          </div>
          <div className="rounded-lg border border-[var(--kapy-blue)] bg-[var(--kapy-card)] p-6">
            <div className="mb-2 flex items-center gap-3">
              <span className="text-2xl">💵</span>
              <h3 className="text-xl font-bold text-[var(--kapy-blue)]">
                USDC
              </h3>
            </div>
            <p className="mb-4 text-sm text-[var(--kapy-muted)]">
              Stablecoin standard on Base. Perfect for dollar-denominated API
              pricing via EIP-3009.
            </p>
            <div className="space-y-1 text-xs font-mono text-[var(--kapy-muted)]">
              <p>
                <span className="text-[var(--kapy-text)]">Address:</span>{" "}
                0x8335...2913
              </p>
              <p>
                <span className="text-[var(--kapy-text)]">Decimals:</span> 6
              </p>
              <p>
                <span className="text-[var(--kapy-text)]">Transfer:</span>{" "}
                EIP-3009
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick start */}
      <section>
        <h2 className="mb-8 text-center text-2xl font-bold">Quick Start</h2>
        <div className="rounded-lg border border-[var(--kapy-border)] bg-[var(--kapy-card)] p-6">
          <p className="mb-3 text-sm text-[var(--kapy-muted)]">
            Install the SDK and protect your API with KAPY payments in 3 lines:
          </p>
          <pre className="overflow-x-auto rounded bg-black p-4 text-sm text-[var(--kapy-green)]">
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
        </div>
      </section>
    </div>
  );
}