---
name: shopify-admin-graphql
description: 'Shopify platform knowledge: plans and fees, the GraphQL Admin API (products, variants, inventory, fulfillment orders), webhooks, rate limits, and the Shopify MCP landscape.'
when_to_use: Use for any Shopify setup, API, webhook, app-stack, fulfillment-service, plan-choice or Shopify MCP question.
metadata:
  roster_id: SK-07
  used_by:
  - shopify-platform-architect
  - integration-mcp-engineer
  - security-engineer
  - qa-reliability-engineer
  - inventory-catalog-specialist
  - seo-ai-discoverability-specialist
---

# Shopify Admin & GraphQL Operations

Source of truth: `docs/05-shopify-platform-and-integrations.md`.

## Facts
- Plans (Nov 2026): Basic $39/mo monthly ($29 annual), card 2.9% + 30¢; Grow $105, 2.7%; Advanced $399, 2.5%; third-party gateway fee 2% / 1% / 0.6%. Start on **Basic**; consider Grow at about $33k/month in sales. Recheck the official pricing page (S31).
- The GraphQL Admin API is primary (REST is legacy). Rate limit is calculated query cost: **100 points/s** standard, 200 Advanced, 1,000 Plus (S34). Batch work, use bulk operations, back off on throttling.
- Key operations: `productSet`/`productCreate`, `productVariantsBulkUpdate`, `inventorySetQuantities`, `FulfillmentOrder` + `fulfillmentCreate`, `orderUpdate`, `refundCreate`, `metafieldsSet`, `publishablePublish`.
- Webhooks: `orders/create`, `orders/paid`, `fulfillments/create`, `inventory_levels/update`, `products/update`, `refunds/create`.
- Least-privilege scopes: `read/write_products`, `read/write_inventory`, `read_orders`, `read/write_fulfillments`, `read/write_merchant_managed_fulfillment_orders`.
- MCP: Dev MCP / AI Toolkit for docs and schema validation; Catalog MCP (UCP) for market lookups; Customer Accounts MCP; community Admin-API servers are not vetted by Shopify (prototype only).

## Guidance
- Validate queries against the schema (Dev MCP) before relying on them; API versions change.
- New products are created as **DRAFT**; publishing is an approval action (CP4).
- Keep the app count low: each app adds page weight and fees.
