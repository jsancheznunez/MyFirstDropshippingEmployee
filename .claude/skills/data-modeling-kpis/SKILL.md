---
name: data-modeling-kpis
description: Design the shared database, decision log and dashboards, and define and compute business and agent KPIs.
when_to_use: Use when designing tables or schemas, defining metrics, building reports or dashboards, or checking whether KPIs are on target.
metadata:
  roster_id: SK-10
  used_by:
  - ai-agent-systems-architect
  - data-analytics-engineer
  - fulfillment-logistics-manager
  - ecommerce-financial-analyst
  - cro-ux-specialist
  - program-manager
---

# Data Modeling & KPI Reporting

Sources: `docs/13-agent-team-architecture.md` §6–7, `docs/11-order-fulfillment-and-operations.md` §7, `docs/07-profitability-and-unit-economics.md` §5.

## Core tables
`product_candidates`, `suppliers`, `supplier_offers`, `pricing_decisions`, `listings`, `orders`, `exceptions`, `approvals`, `decision_log`, `kpis_daily`. Every decision row stores the inputs, a rationale summary, the actor and a timestamp.

## KPI targets
| Area | KPI | Target |
|---|---|---|
| Ops | Orders submitted within SLA | ≥ 99% |
| Ops | On-time tracking upload | ≥ 95% |
| Ops | Order-to-delivery | ≤ 7 business days |
| Ops | Oversells | 0 |
| Finance | CM1 margin | ≥ 45% |
| Finance | Refund rate / chargebacks | ≤ 5% / < 0.5% |
| Marketing | Conversion rate | median 1.3–1.4%; aim for ≥ 2.7% (top 20%) |
| Agents | Orders processed with no manual touch | ≥ 90% |
| Agents | Exceptions caught before the customer complains | ≥ 80% |
| Agents | Owner ops time | ≤ 30 min/day by month 3 |

## Rules
Define each metric precisely (numerator, denominator, window, source). Separate leading from lagging indicators. Don't compute metrics from a sample without saying so.
