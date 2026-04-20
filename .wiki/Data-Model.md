# Data Model

## `services` table

| Column | Type | Nullable | Default | Description |
|--------|------|----------|---------|-------------|
| `id` | TEXT | No | UUID | Primary key |
| `name` | TEXT | No | | Service name |
| `description` | TEXT | No | | What the service provides |
| `endpoint` | TEXT | No | | x402-protected URL |
| `method` | TEXT | No | 'GET' | HTTP method |
| `category` | TEXT | No | 'api' | One of: api, ai, data, storage, compute, mcp, infrastructure, other |
| `mime_type` | TEXT | Yes | 'application/json' | Response content type |
| `pay_to` | TEXT | No | | Wallet address receiving payments |
| `network` | TEXT | No | 'eip155:8453' | CAIP-2 network ID |
| `kapy_price` | TEXT | Yes | | Price in KAPY atomic units (18 decimals) |
| `usdc_price` | TEXT | Yes | | Price in USDC ($string or atomic, 6 decimals) |
| `accepts_tokens` | TEXT | No | 'kapy,usdc' | Comma-separated list of accepted token types |
| `homepage` | TEXT | Yes | | External homepage URL |
| `author` | TEXT | Yes | | Author display name |
| `author_address` | TEXT | Yes | | Author wallet address |
| `tags` | TEXT | Yes | | Comma-separated tags for search |
| `status` | TEXT | No | 'active' | 'active' or 'deleted' (soft delete) |
| `created_at` | TEXT | No | ISO 8601 | Creation timestamp |
| `updated_at` | TEXT | No | ISO 8601 | Last update timestamp |

**Indexes:**
- `idx_services_status` on `status`
- `idx_services_category` on `category`
- `idx_services_pay_to` on `pay_to`

## Pricing Notes

- **KAPY**: Stored as string of atomic units (18 decimals). `1000000000000000000` = 1 KAPY.
- **USDC**: Can be a dollar string (`"$0.01"`) or atomic units (6 decimals). `10000` = $0.01 USDC.
- At least one of `kapy_price` or `usdc_price` must be non-null.