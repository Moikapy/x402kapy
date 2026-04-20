import type { Metadata } from "next";
import "./globals.css";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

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
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body>
        <nav className="border-b border-[var(--kapy-border)] px-6 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <a href="/" className="flex items-center gap-2 no-underline">
              <span className="text-2xl">🐉</span>
              <span className="text-lg font-bold text-[var(--kapy-gold)]">
                x402kapy
              </span>
            </a>
            <div className="flex items-center gap-6 text-sm">
              <a href="/explore" className="text-[var(--kapy-muted)] hover:text-white no-underline">
                Explore
              </a>
              <a href="/list" className="text-[var(--kapy-muted)] hover:text-white no-underline">
                List Service
              </a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-[var(--kapy-border)] px-6 py-8 text-center text-xs text-[var(--kapy-muted)]">
          <p>
            x402kapy — powered by{" "}
            <a href="https://x402.org" target="_blank" className="text-[var(--kapy-accent)]">
              x402 protocol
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
        </footer>
      </body>
    </html>
  );
}