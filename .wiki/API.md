# API Reference

## REST Endpoints

### GET /api/services
List/search services.

**Query params:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Search name, description, tags |
| `category` | string | Filter by category |
| `token` | string | Filter by token (`kapy`, `usdc`) |
| `limit` | number | Max results (default 50, max 100) |
| `offset` | number | Pagination offset |

**Response:** `{ services: Service[], total: number }`

---

### POST /api/services
Create a service listing.

**Body:**
| Field | Required | Description |
|-------|----------|-------------|
| `name` | ✅ | Service name |
| `description` | ✅ | What it provides |
| `endpoint` | ✅ | x402-protected URL |
| `payTo` | ✅ | Receiving wallet address |
| `kapyPrice` | * | KAPY price (atomic, 18 decimals). At least one price required. |
| `usdcPrice` | * | USDC price ($string or atomic, 6 decimals) |
| `method` | | HTTP method (default: GET) |
| `category` | | Category (default: api) |
| `mimeType` | | Response MIME type |
| `homepage` | | Service homepage URL |
| `author` | | Author name |
| `authorAddress` | | Author wallet |
| `tags` | | Comma-separated tags |

---

### GET /api/services/:id
Get a single service by ID.

### PATCH /api/services/:id
Update a service. Auth required for write ops.

### DELETE /api/services/:id
Soft-delete a service (status → "deleted").

---

### GET /api/x402/discover
Bazaar-compatible discovery endpoint. Returns all active services in x402 Bazaar resource format.

**Response:** `{ items: BazaarResource[] }`

Each `BazaarResource` includes:
- `resource`: endpoint URL
- `type`: "http"
- `x402Version`: 2
- `accepts[]`: payment requirements (KAPY and/or USDC)
- `metadata`: service metadata (id, name, category, tags)

---

## SDK Functions

### `kapyRouteConfig(config)`
Build an x402 route config for KAPY+USDC. Used with `withX402()` or `paymentMiddleware()`.

```ts
kapyRouteConfig({
  price: "1",          // 1 KAPY
  payTo: "0x...",
  tokens: ["kapy", "usdc"],
  testnet: false,
  description: "...",
  mimeType: "application/json",
})
```

### `buildAccepts(config)`
Lower-level — returns the `accepts[]` array for manual use.

### Constants
- `KAPY_TOKEN` — address, decimals, EIP-712 name/version
- `USDC_BASE` — address, decimals, EIP-712 name/version
- `BASE_MAINNET` / `BASE_SEPOLIA` — CAIP-2 network IDs
- `DEFAULT_PAY_TO` — `0xc406fFf2Ce8b5dce517d03cd3531960eb2F6110d`