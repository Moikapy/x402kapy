import type { Metadata } from "next";
import "./globals.css";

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
        <nav className="border-b border-border px-6 py-4">
          <div className="mx-auto flex max-w-6xl items-center justify-between">
            <a href="/" className="flex items-center gap-2 no-underline">
              <span className="text-2xl">🐉</span>
              <span className="text-lg font-bold text-[var(--kapy-gold)]">
                x402kapy
              </span>
            </a>
            <div className="flex items-center gap-4">
              <a
                href="/explore"
                className="text-sm text-muted-foreground no-underline hover:text-foreground"
              >
                Explore
              </a>
              <a
                href="/list"
                className="text-sm text-muted-foreground no-underline hover:text-foreground"
              >
                List Service
              </a>
              <a
                href="/api/x402/discover"
                className="inline-flex items-center rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground no-underline hover:bg-primary/90"
              >
                /discover
              </a>
            </div>
          </div>
        </nav>
        <main>{children}</main>
        <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
          <p>
            x402kapy — powered by{" "}
            <a href="https://x402.org" target="_blank" className="text-primary">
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