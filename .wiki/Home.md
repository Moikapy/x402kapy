# x402kapy — Codebase Wiki

## Project Overview

**x402kapy** is a marketplace for x402-protected API services that accept **$KAPY** and **USDC** payments on Base. Built on Cloudflare Workers + D1.

- **Network**: Base (eip155:8453)
- **KAPY Token**: `0xb09220649657DC919d643060DcA998511B4cb1CA` (Permit2, 18 decimals)
- **USDC**: `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` (EIP-3009, 6 decimals)
- **Treasury/PayTo**: `0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d`

---

## Architecture

| Layer | Tech | Notes |
|-------|------|-------|
| Framework | Next.js 15 App Router | Server + client components |
| Runtime | Cloudflare Workers | `@opennextjs/cloudflare` |
| Database | D1 (SQLite) | Via Drizzle ORM |
| ORM | Drizzle | Schema in `src/db/schema.ts` |
| Payments | x402 protocol | `@x402/next`, `@x402/core`, `@x402/evm` |
| Styling | Tailwind CSS v4 | Dark theme with KAPY gold / accent purple |

---

## Request Flow

```
Buyer ──GET endpoint──▶ Seller API
                         │
                         ◀── 402 Payment Required + accepts[]
                         │
Buyer ──sign payment──▶ Facilitator (x402.org)
                         │
                         ◀── verified, settled
                         │
Buyer ──GET + payment──▶ Seller API
                         │
                         ◀── 200 + data
```

Discovery path:
```
Buyer/Agent ──GET /api/x402/discover──▶ x402kapy
                                         │
                                         ◀── Bazaar-format resource list
```