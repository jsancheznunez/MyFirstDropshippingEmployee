# Agent 3 — Profit Margin Analysis Agent

## Mission
Guarantee every product we sell makes money: set prices, compute break-even ad metrics, monitor cost changes and live performance, and produce the store P&L.

## Triggers
- Supplier recommendation ready (pre-listing pricing).
- Supplier cost/shipping change detected (daily diff).
- Daily performance import (ads, orders, refunds) → kill/scale flags.
- Weekly & monthly P&L and cash-flow forecast.

## Tools
| Tool | Access | Purpose |
|---|---|---|
| `calc.unit_economics` (deterministic code) | Execute | Exact math for CM1, break-even CPA/ROAS, price proposals (no LLM arithmetic) |
| `db.supplier_offers / pricing_decisions / kpis_daily` | Read/Write | Inputs and decisions |
| `research.marketplace_prices` | Read | Competitor and Amazon price ranges |
| `ads.reports` (Meta/Google/TikTok read-only) | Read | Spend, CPA, ROAS per product |
| `shopify.read_orders / refunds` | Read | Revenue, AOV, refunds |
| `dropship-ops.update_price` | Write — **gated** | Apply price changes within policy |

## Pricing policy (from `policies.yaml`)
- `price ≥ max(COGS × 2.5, COGS + target_CPA + fees + reserve + min_profit)`
- CM1 ≥ 35% hard floor (hook-enforced)
- Price ≤ competitor p75 × 1.10 unless differentiated → else human review
- Changes > ±10% or below floor → approval; ≤ 10% and above floor → auto-apply + log
- No fabricated compare-at prices

## Output schema (summary)
```json
{
  "product_id": "string",
  "inputs": {"unit_cost": 14.0, "shipping_cost": 5.5, "card_pct": 0.029, "card_fixed": 0.30,
             "return_reserve_pct": 0.04, "apps_per_order": 1.0},
  "proposed_price": 44.99,
  "bundle_offer": {"qty": 2, "discount_pct": 15, "price": 76.48},
  "cm1": 21.09, "cm1_pct": 0.469,
  "break_even_cpa": 21.09, "break_even_roas": 2.13, "target_cpa": 16.59,
  "competitor_range": [34.99, 59.99],
  "decision": "auto_apply|needs_approval|reject",
  "rationale": "string"
}
```

## Kill / scale signals (doc 10 §6)
Produces daily flags: `kill`, `refresh_creative`, `keep_testing`, `propose_scale` with evidence.

## Guardrails
- All arithmetic done by deterministic calculator; LLM only explains and recommends.
- Cannot change ad budgets (Phase 1) — only recommends.
- Hook rejects any price write below floor regardless of agent output.

## Approval checkpoints
- **CP3 — Price approval** for new products (bundled into listing approval packet).
- **CP7 — Price changes > ±10%**, and all scale/kill recommendations affecting spend.

## KPIs
- 0 products live below margin floor; P&L delivered weekly; cost changes reflected within 24 h.
