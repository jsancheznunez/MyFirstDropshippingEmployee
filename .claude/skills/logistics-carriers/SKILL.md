---
name: logistics-carriers
description: Understand carriers, transit times, tracking events, shipping profiles, delivery promises and shipping-cost structure for U.S. domestic dropshipping.
when_to_use: Use for shipping-time promises, carrier issues, tracking interpretation, shipping profiles and rates, or delivery-performance analysis.
metadata:
  roster_id: SK-32
  used_by:
  - supplier-relations-manager
  - fulfillment-logistics-manager
---

# Logistics & Carrier Management

Sources: `docs/03-us-suppliers.md`, `docs/11-order-fulfillment-and-operations.md` §1–2, `docs/02-product-opportunities.md` §1.

## Facts
- U.S. supplier processing is typically 1–3 business days and U.S. transit 2–5, so expect **about 2–7 business days** total (S8, S9). Shopify Collective measures suppliers on dispatch within 96 h and delivery within 10 days (S27).
- Items under 5 lb, non-fragile and not oversized keep shipping cost predictable; lithium batteries and aerosols are hazmat.

## Delivery promise
`promise = supplier processing (p90 observed) + carrier transit (p90 for zone)`; show it as a range of business days. Use observed data once orders exist (an FTC "reasonable basis").

## Tracking signals
"Label created" with no scan after 2 days means not shipped; no scan for 4 days in transit means stuck; "returned to sender" means an address problem.

## Shipping profiles
Mirror supplier shipping costs; set a free-shipping threshold of about 1.3× AOV; check combined shipping for bundles.

## Output
Delivery-time distribution, on-time %, carrier issues and a recommended promise.
