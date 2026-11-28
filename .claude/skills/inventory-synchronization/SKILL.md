---
name: inventory-synchronization
description: 'Rules for syncing supplier stock, cost and availability to Shopify: buffers, sold-out thresholds, reconciliation and discontinuation handling.'
when_to_use: Use for oversell prevention, stock-sync design, supplier cost changes, discontinued SKUs, or inventory mismatches.
metadata:
  roster_id: SK-11
  used_by:
  - shopify-platform-architect
  - integration-mcp-engineer
  - qa-reliability-engineer
  - inventory-catalog-specialist
---

# Inventory Synchronization

Sources: `docs/11-order-fulfillment-and-operations.md` §3, `docs/14-workflows-and-approval-checkpoints.md` §4.

## Rules
1. Listed stock = supplier stock − safety buffer (for example 3 units or 10%).
2. Supplier stock ≤ threshold (for example 5) → set Shopify inventory to 0 and notify. Automatic and reversible.
3. SKU discontinued → unpublish the product; Supplier Research proposes a backup (a switch needs CP6).
4. Cost or shipping change → recalculate economics. Changes ≤ ±10% that stay above the floor are auto-applied; anything else needs CP7.
5. Daily reconciliation of Shopify against the supplier feed for all active SKUs; log every mismatch as an exception.
6. Know each supplier app's sync frequency; aim for at least hourly on live SKUs.

## Design notes
Make updates idempotent, use `inventorySetQuantities` in batches within rate limits, and never delete products (unpublish instead). Target: **0 oversells**.
