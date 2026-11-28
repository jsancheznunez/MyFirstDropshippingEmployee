---
name: unit-economics-pricing
description: Calculate per-order contribution (CM1), break-even CPA and ROAS, and apply the store's pricing rules and margin floors.
when_to_use: Use for any question about price points, margins, bundles, whether a product or ad campaign can be profitable, or the impact of cost changes.
metadata:
  roster_id: SK-05
  used_by:
  - ecommerce-business-strategist
  - product-sourcing-merchandiser
  - supplier-relations-manager
  - ecommerce-financial-analyst
  - pricing-strategist
  - performance-marketing-specialist
  - cro-ux-specialist
---

# Unit Economics & Pricing

Source of truth: `docs/07-profitability-and-unit-economics.md`.

## Formula
```
R    = price + shipping charged
COGS = supplier product cost + supplier shipping
Fees = R × card% + $0.30          (Basic plan: 2.9% + 30¢)
CM1  = R − COGS − Fees − R × return_reserve(3–5%) − apps_per_order
Break-even CPA = CM1      Break-even ROAS = R ÷ CM1
```
Do the arithmetic step by step and show it. Use a calculator (Bash/python) when available rather than mental math.

## Pricing rules
1. `price ≥ max(COGS × 2.5, COGS + target_CPA + fees + reserve + min_profit)`
2. `price ≤ competitor_p75 × 1.10` unless the offer is differentiated; otherwise send it for human review.
3. **CM1 ≥ 35% of revenue** is a hard floor.
4. Changes over ±10% need Owner approval (CP7).
5. No invented compare-at prices (FTC 16 CFR 233).

## Reality check
The median Meta CPA is about $39–40 and the median ROAS about 1.88 (S14, S15). A $44.99 single item with $19.50 COGS has CM1 of about $21.09, so it **loses money at median CPA**. The levers are AOV of $60 or more (bundles), COGS ≤ 33%, better-than-median conversion, and owned channels.

## Output
An inputs table, CM1 and CM1%, break-even CPA and ROAS, target CPA, a recommended price and bundle, and a decision (auto-apply, needs approval or reject).
