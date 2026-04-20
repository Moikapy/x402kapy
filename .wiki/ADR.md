# Architecture Decision Records

## ADR-001: D1 over KV for service storage

**Status**: Accepted

**Context**: Service listings need search, filter, sort, and pagination. Cloudflare KV is key-value only.

**Decision**: Use D1 (SQLite) via Drizzle ORM. Enables SQL queries for category/token/full-text search.

**Consequences**: Requires Drizzle migration workflow. Slightly more complex than KV but far more query-capable.

---

## ADR-002: Permit2 for KAPY, EIP-3009 for USDC

**Status**: Accepted

**Context**: KAPY is a standard ERC-20 without `transferWithAuthorization`. USDC on Base supports EIP-3009.

**Decision**: Use Permit2 (Uniswap) as the universal fallback for KAPY. Use EIP-3009 for USDC (simpler, single signature).

**Consequences**: KAPY payments require a one-time Permit2 approval (gasless with the EIP-2612 sponsoring extension). USDC payments are single-signature.

---

## ADR-003: Code-as-wiki

**Status**: Accepted

**Context**: A user-facing wiki page component was initially built but the user wanted a codebase wiki instead.

**Decision**: Use `.wiki/` markdown files for developer documentation. No wiki route in the website. The site exposes `/api/x402/discover` and CRUD endpoints instead.

**Consequences**: Documentation is version-controlled with the code. Simpler site. README + .wiki/ = full docs.

---

## ADR-004: Soft deletes for services

**Status**: Accepted

**Context**: Hard-deleting services breaks any external references and is irreversible.

**Decision**: Use `status` field (`active`/`deleted`) for soft deletes.

**Consequences**: Deleted services don't appear in listings or discovery but data is preserved for recovery.

---

## ADR-005: Bazaar-compatible discovery endpoint

**Status**: Accepted

**Context**: x402 has a standard "Bazaar" discovery format for listing payable endpoints.

**Decision**: `/api/x402/discover` returns Bazaar-compatible resource objects so existing x402 clients can consume it without translation.

**Consequences**: Interoperable with the x402 ecosystem out of the box.