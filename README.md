# x402kapy 🐉

A marketplace for x402-protected API services accepting **$KAPY** and **USDC** on Base.

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router) |
| Runtime | Cloudflare Workers |
| Database | D1 (SQLite) via Drizzle ORM |
| Deployment | Wrangler + @opennextjs/cloudflare |
| Payments | x402 protocol — KAPY (Permit2) + USDC (EIP-3009) |
| Network | Base (eip155:8453) |

## Quick Start

```bash
# Install dependencies
bun install

# Create D1 database
wrangler d1 create x402kapy-db
# → Copy database_id into wrangler.toml

# Generate & apply migrations
bun drizzle-kit generate
wrangler d1 migrations apply x402kapy-db --local

# Local dev
bun run dev

# Build for Cloudflare
bun run build:cf

# Deploy
bun run deploy
```

## Project Structure

```
x402kapy/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout with nav
│   │   ├── page.tsx            # Landing page
│   │   ├── explore/page.tsx    # Browse services
│   │   ├── list/page.tsx       # Submit a service
│   │   ├── service/[id]/       # Service detail
│   │   └── api/
│   │       ├── services/       # CRUD API (GET/POST/PATCH/DELETE)
│   │       └── x402/discover/  # Bazaar-compatible discovery
│   ├── db/
│   │   ├── schema.ts           # Drizzle schema (services table)
│   │   ├── index.ts            # D1 database helper
│   │   └── local.ts            # Local SQLite fallback
│   ├── lib/
│   │   ├── tokens.ts           # KAPY + USDC token configs
│   │   ├── sdk.ts              # SDK core (kapyRouteConfig, buildAccepts)
│   │   ├── utils.ts            # Helpers (ID gen, formatting)
│   │   └── env.ts              # Cloudflare env var helper
│   └── middleware.ts           # Auth middleware
├── drizzle/                    # SQL migrations
├── wrangler.toml               # Cloudflare config
└── package.json
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/services` | List/search services |
| POST | `/api/services` | Create a service |
| GET | `/api/services/:id` | Get service detail |
| PATCH | `/api/services/:id` | Update a service |
| DELETE | `/api/services/:id` | Soft-delete a service |
| GET | `/api/x402/discover` | Bazaar-compatible discovery |

## Token Support

| Token | Address | Decimals | Transfer |
|-------|---------|----------|----------|
| **KAPY** | `0xb09220649657DC919d643060DcA998511B4cb1CA` | 18 | Permit2 |
| **USDC** | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` | 6 | EIP-3009 |

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `PAY_TO_ADDRESS` | Yes | Default receiving wallet |
| `ADMIN_PASSWORD_HASH` | Prod | Admin auth |
| `SESSION_SECRET` | Prod | Session signing |

## Deployment

See [Deployment wiki](.wiki/) or:

```bash
bun run build:cf
bun run deploy
```

---

Built with 🐉 by Shalom — *x402-powered, KAPY-fueled.*