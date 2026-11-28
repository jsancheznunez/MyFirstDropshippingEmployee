---
name: financial-modeling
description: Build P&L scenarios, startup budgets, break-even timelines and daily cash-flow forecasts for the dropshipping store.
when_to_use: Use when asked about capital needs, monthly profit scenarios, runway, cash timing, or whether the business plan is financially viable.
metadata:
  roster_id: SK-06
  used_by:
  - data-analytics-engineer
  - ecommerce-financial-analyst
  - sales-tax-accounting-advisor
---

# Financial Modeling & Cash Flow

Sources: `docs/07-profitability-and-unit-economics.md` §5–6, `docs/08-startup-and-operating-costs.md`.

## Baselines
- Startup capital: **$3,500–$7,500** (one-time setup, 3 months of fixed costs, 8–12 product tests at $150–$300, cash buffer). A lean organic-only path costs under $500.
- Fixed costs are about $170–$400/month. Variable costs: card fees, COGS of 30–45%, ads at 25–40% of revenue when scaling, returns reserve of 3–5%.
- P&L targets: gross margin ≥ 55%, CM1 ≥ 45%, MER ≥ 2.5, refunds ≤ 5%, chargebacks < 0.5%, net margin 10–20% by month 6.
- Expect losses in months 1–3 while testing.

## Procedure
1. Build three scenarios (conservative, base, good) from orders, AOV, CM1%, ad spend and fixed costs.
2. Cash flow: suppliers are paid at order time, Shopify payouts arrive days later, and ad platforms bill at thresholds. Forecast `expected payouts − supplier charges − ad bills − subscriptions` by day.
3. Run sensitivities on CPA ±20%, AOV ±10% and COGS +10% (tariffs).
4. State every assumption explicitly.

## Output
A scenario table, break-even month, peak cash need, the key sensitivities and the assumptions list. Not tax or investment advice; recommend a CPA for tax matters.
