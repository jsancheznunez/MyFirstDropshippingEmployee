# 07 — Profitability & Unit Economics

## 1. Per-order profit formula

```
Revenue (R)            = selling price + shipping charged
COGS                   = supplier product cost + supplier shipping cost
Payment fees           = R × card% + $0.30          (Basic: 2.9% + 30¢)  [S31]
Returns/refund reserve = R × return_rate_allowance   (plan 3–5%)
Apps & tools per order = monthly app cost ÷ monthly orders
Contribution before ads (CM1) = R − COGS − payment fees − returns reserve − apps/order
Ad cost per purchase (CPA)
Contribution after ads (CM2)  = CM1 − CPA
```

**Break-even CPA = CM1.** **Break-even ROAS = R ÷ CM1.**

## 2. Worked example (typical U.S.-supplier general product)

| Line | Amount |
|---|---|
| Selling price (free shipping) | $44.99 |
| Supplier product cost | $14.00 |
| Supplier U.S. shipping | $5.50 |
| **COGS** | **$19.50** (43% of price) |
| Shopify Payments 2.9% + 30¢ | $1.60 |
| Returns/refunds reserve (4%) | $1.80 |
| Apps/tools per order ($120/mo ÷ 120 orders) | $1.00 |
| **CM1 (before ads)** | **$21.09** (46.9%) |
| Break-even CPA | $21.09 |
| Break-even ROAS | 2.13 |
| Target CPA (keep 10% net margin → $4.50 profit) | ≤ $16.59 → target ROAS ≥ 2.71 |

**Reality check:** Triple Whale's ecommerce median Meta CPA is ~$39–40 and median ROAS ~1.88 (Nov 2025–Oct 2026) [S14][S15]. A **$45 single-item product does not work with median paid performance**. To be profitable we need some combination of:
- higher AOV (bundles "buy 2 get 15% off", upsells, free-shipping threshold) → target AOV ≥ $60,
- better-than-median creative & conversion rate (top-20% Shopify stores convert ≥ 2.7–2.8% vs. 1.3–1.4% median [S20][S43]),
- organic/owned traffic (TikTok organic, email/SMS, SEO, AI-shopping channels),
- higher-margin products (COGS ≤ 33%).

## 3. Same example with AOV optimization

| | Single item | Bundle (2 units, 15% off) |
|---|---|---|
| Revenue | $44.99 | $76.48 |
| COGS (2 × $14 + $7.00 combined shipping) | $19.50 | $35.00 |
| Payment fees | $1.60 | $2.52 |
| Returns reserve 4% | $1.80 | $3.06 |
| Apps/order | $1.00 | $1.00 |
| CM1 | $21.09 | $34.90 |
| Break-even ROAS | 2.13 | 2.19 |
| Profit at $30 CPA | **−$8.91** | **+$4.90** |

Bundles raise absolute contribution per purchase, which is what pays for ads.

## 4. Pricing rules for the Profit Margin Agent

1. `price ≥ max(COGS × 2.5, COGS + target_CPA + fees + reserve + min_profit)`
2. `price ≤ competitor_p75 × 1.10` unless offer is differentiated (bundle, faster shipping) — otherwise flag for human review.
3. Round to charm pricing ($X.99 / $X.95) — configurable.
4. **Hard floor:** CM1 margin ≥ 35% of revenue; never publish below (enforced by hook).
5. Recalculate daily on supplier cost/shipping changes; changes > ±10% require approval.
6. Compare-at price only if the item was genuinely offered at that price (FTC pricing rules — doc 09); default: don't use fake "was" prices.

## 5. Store-level P&L targets (first 6 months)

| Metric | Target |
|---|---|
| Gross margin (after COGS) | ≥ 55% |
| CM1 margin | ≥ 45% |
| Blended ROAS (all paid) | ≥ break-even × 1.2 |
| MER (revenue ÷ total marketing) | ≥ 2.5 |
| Refund rate | ≤ 5% |
| Chargeback rate | < 0.5% (card networks penalize ~1%) |
| Net margin | 10–20% by month 6 |

## 6. Monthly scenario (Phase 1, illustrative)

| | Conservative | Base | Good |
|---|---|---|---|
| Orders/month | 60 | 150 | 400 |
| AOV | $50 | $58 | $62 |
| Revenue | $3,000 | $8,700 | $24,800 |
| CM1 @ 45% | $1,350 | $3,915 | $11,160 |
| Ad spend | $1,500 | $3,000 | $7,500 |
| Fixed costs (doc 08) | $250 | $300 | $400 |
| **Net** | **−$400** | **+$615** | **+$3,260** |

Most new stores lose money in months 1–3 while testing products; budget accordingly (doc 08).

## Sources
See [sources.md](sources.md): S14, S15, S20, S31, S43.
