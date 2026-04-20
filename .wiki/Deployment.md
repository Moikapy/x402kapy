# Deployment Guide

## Prerequisites

- [Bun](https://bun.sh) installed
- Cloudflare account
- Wrangler authenticated (`wrangler login`)

## Steps

### 1. Install dependencies

```bash
cd x402kapy
bun install
```

### 2. Create D1 database

```bash
wrangler d1 create x402kapy-db
```

Copy the `database_id` from the output into `wrangler.toml`.

### 3. Apply migrations

```bash
bun drizzle-kit generate
wrangler d1 migrations apply x402kapy-db --local    # local dev
wrangler d1 migrations apply x402kapy-db --remote    # production
```

### 4. Set secrets

```bash
wrangler secret put ADMIN_PASSWORD_HASH
wrangler secret put SESSION_SECRET
```

### 5. Build & Deploy

```bash
bun run build          # Next.js build
bun run build:cf       # Cloudflare Worker build
bun run deploy         # Deploy with wrangler
```

### 6. Custom domain (optional)

```bash
wrangler tail          # Stream logs
```

## Local Development

```bash
bun run dev            # Next.js dev server on :3000
# OR
bun run preview         # Cloudflare Workers dev with D1 local
```

## Environment Variables

| Variable | Where | Description |
|----------|-------|-------------|
| `PAY_TO_ADDRESS` | .env.local / CF secret | Default receiving wallet |
| `ADMIN_PASSWORD_HASH` | CF secret | Admin auth |
| `SESSION_SECRET` | CF secret | Session signing |

## Troubleshooting

- **D1 binding not found**: Use `wrangler dev` or `bun run preview` (not just `next dev`) when testing D1 locally.
- **Build fails**: Clear `.next` and `.open-next`, then rebuild.
- **x402 402 loop**: Check facilitator URL and network config match (testnet vs mainnet).