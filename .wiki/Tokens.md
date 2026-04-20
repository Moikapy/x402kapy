# Tokens & Payments

## KAPY ($KAPY)

| Field | Value |
|-------|-------|
| Name | Token Kapy |
| Symbol | KAPY |
| Chain | Base (Ethereum L2) |
| Address | `0xb09220649657DC919d643060DcA998511B4cb1CA` |
| Decimals | 18 |
| Max Supply | 100,000,000,000 |
| Transfer Method | Permit2 (standard ERC-20) |
| Launched via | [flaunch.gg](https://flaunch.gg) |
| Explorer | [BaseScan](https://basescan.org/token/0xb09220649657DC919d643060DcA998511B4cb1CA) |

### EIP-712 Signature Data

```json
{
  "name": "Token Kapy",
  "version": "1"
}
```

### Payment Flow (KAPY)

1. Buyer requests endpoint → gets 402 with payment requirements
2. Buyer signs Permit2 permit (off-chain)
3. Facilitator verifies and settles via Permit2 proxy
4. Gasless for the buyer (facilitator sponsors gas)
5. Requires one-time Permit2 approval (also gasless with EIP-2612 sponsorship)

---

## USDC

| Field | Value |
|-------|-------|
| Name | USD Coin |
| Address | `0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913` |
| Decimals | 6 |
| Transfer Method | EIP-3009 (`transferWithAuthorization`) |

### EIP-712 Signature Data

```json
{
  "name": "USD Coin",
  "version": "2"
}
```

### Payment Flow (USDC)

Simpler than KAPY — single off-chain signature, no approval step needed.

---

## Pricing Conventions in x402kapy

| Token | Format | Example |
|-------|--------|---------|
| KAPY | Atomic units (18 decimals) | `1000000000000000000` = 1 KAPY |
| USDC | Dollar string or atomic (6 decimals) | `"$0.01"` or `10000` = $0.01 USDC |

The SDK's `kapyRouteConfig()` and `buildAccepts()` handle unit conversion automatically when you pass human-readable prices like `"1"` or `"$0.01"`.