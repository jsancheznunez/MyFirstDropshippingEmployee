---
name: order-sla-monitoring
description: Track every order from payment to delivery against SLAs, detect at-risk orders early, and produce operational reports.
when_to_use: Use for order-flow design, SLA definitions, late shipments, tracking gaps, or the daily, weekly and monthly ops reports.
metadata:
  roster_id: SK-12
  used_by:
  - data-analytics-engineer
  - qa-reliability-engineer
  - fulfillment-logistics-manager
  - inventory-catalog-specialist
  - payments-fraud-specialist
---

# Order Lifecycle & SLA Monitoring

Sources: `docs/11-order-fulfillment-and-operations.md` §1–2, `docs/agents/order-monitoring-agent.md`.

## Lifecycle timestamps
paid → submitted to supplier → supplier accepted → tracking uploaded → first carrier scan → delivered.

## SLAs
| Stage | SLA | Alert |
|---|---|---|
| Order → submitted | ≤ 2 h automatic / same business day manual | > 4 h |
| Processing → tracking | ≤ stated processing time (≤ 3 business days) | SLA + 1 business day |
| Label → first scan | ≤ 2 days | "label created" only for > 2 days |
| Delivery | ≤ stated window | Past window or no scan for 4 days |
| Customer inquiry | First response ≤ 24 h | > 24 h |
| Refund after approval | ≤ 2 business days | > 2 days |

## Severity
Low: informational. Medium: customer-visible risk, so ping the supplier and send a proactive update. High: the promise will break, so send the FTC delay-option notice and alert the Owner; also lost parcels, chargebacks and high-risk orders.

## Reports
Daily digest; weekly supplier on-time % and refund reasons; monthly nexus and FTC shipping-performance evidence.
