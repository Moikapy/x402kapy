import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "x402kapy — KAPY-Powered API Marketplace",
  description:
    "List and discover x402-protected API services accepting KAPY and USDC on Base.",
  openGraph: {
    title: "x402kapy",
    description: "KAPY-Powered API Marketplace on Base",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground antialiased">
        {/* Nav — Parallel style: sticky, minimal, monospace accent */}
        <header className="sticky top-0 z-30 border-b border-border bg-background/80 backdrop-blur-sm">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
            <Link href="/" className="flex items-center gap-2 no-underline">
              <span className="text-lg">🐉</span>
              <span className="font-mono text-sm font-bold tracking-tight text-[var(--kapy-gold)]">
                x402kapy
              </span>
            </Link>
            <nav className="flex items-center gap-1">
              <Link
                href="/explore"
                className="px-3 py-1.5 font-mono text-xs text-muted-foreground no-underline hover:text-foreground transition-colors"
              >
                Explore
              </Link>
              <Link
                href="/list"
                className="px-3 py-1.5 font-mono text-xs text-muted-foreground no-underline hover:text-foreground transition-colors"
              >
                List
              </Link>
              <a
                href="/api/x402/discover"
                className="ml-2 inline-flex items-center rounded border border-border px-3 py-1 font-mono text-[11px] text-muted-foreground no-underline hover:border-[var(--kapy-purple)] hover:text-[var(--kapy-purple)] transition-colors"
              >
                /discover
              </a>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        {/* Footer — Parallel style: minimal, monospace */}
        <footer className="border-t border-border px-6 py-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between text-[11px] font-mono text-muted-foreground">
            <p>x402kapy</p>
            <p>
              powered by{" "}
              <a href="https://x402.org" target="_blank" className="text-[var(--kapy-gold)]">
                x402
              </a>{" "}
              &{" "}
              <a
                href="https://basescan.org/token/0xb09220649657DC919d643060DcA998511B4cb1CA"
                target="_blank"
                className="text-[var(--kapy-gold)]"
              >
                $KAPY
              </a>{" "}
              on Base
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}