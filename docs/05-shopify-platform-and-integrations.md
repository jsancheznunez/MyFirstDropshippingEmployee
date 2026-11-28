# 05 — Shopify Platform & Integrations

## 1. Shopify plans (U.S., November 2026)

| Plan | Monthly billing | Annual billing (per mo) | Online card rate (Shopify Payments) | 3rd-party gateway fee | Staff accounts |
|---|---|---|---|---|---|
| Basic | $39 | $29 | 2.9% + 30¢ | 2.0% | 0 (owner only) |
| Grow | $105 | $89 (Shopify page) / some guides list $79 | 2.7% + 30¢ | 1.0% | 5 |
| Advanced | $399 | $359 (Shopify page) / some guides list $299 | 2.5% + 30¢ | 0.6% | 15 |
| Plus | from $2,300 (3-yr term) | — | 2.25% + 30¢ | 0.2% | Unlimited |
| Agentic | $0 | — | — | — | Sells only via AI chats & Shopify channels, no online store |

- New stores: 3-day trial, then $1/month for the first 3 months [S31][S32][S33].
- Third-party guides disagree on annual Grow/Advanced prices; **Shopify's official pricing page is authoritative** — re-check at signup [S31].
- **Recommendation:** start on **Basic**. Our agents use API access (no staff seat needed). Move to Grow at ~$33k/month in sales when the lower card rate pays for the plan difference [S32].

## 2. Core Shopify features we rely on

| Feature | Use |
|---|---|
| Products, variants, collections, metafields | Catalog managed by Listing Manager Agent |
| Inventory & locations | Supplier stock synced per location / supplier app |
| Fulfillment orders & fulfillment services | Supplier apps register as fulfillment services; orders route automatically |
| Shopify Payments | Lowest fees, no extra gateway fee, chargeback tools |
| Shopify Flow | Deterministic automations (tag high-risk orders, alert on low stock) |
| Shopify Markets / Tax | Collect sales tax; tax reports (doc 09) |
| Shop app / Shop Pay | Higher checkout conversion |
| Shopify Collective (retailer app) | Free U.S. supplier network [S26] |
| Webhooks | `orders/create`, `orders/paid`, `fulfillments/create`, `inventory_levels/update`, `products/update`, `refunds/create`, etc. feed the Order Monitoring Agent |

## 3. APIs

- **GraphQL Admin API** — the primary API for apps and agents (REST Admin is legacy). Rate limits use calculated query cost: **100 points/second** on standard plans, 200 on Advanced, 1,000 on Plus [S34][S35]. Agents must batch, use bulk operations for large exports, and back off on throttling.
- Key objects/mutations: `productSet`/`productCreate`, `productVariantsBulkUpdate`, `inventorySetQuantities`, `FulfillmentOrder` + `fulfillmentCreate` (with tracking), `orderUpdate`, `refundCreate`, `metafieldsSet`, `publishablePublish`.
- **Auth:** create a custom app in the Shopify Dev Dashboard / admin, request minimal scopes (`read/write_products`, `read/write_inventory`, `read_orders`, `read/write_fulfillments`, `read/write_merchant_managed_fulfillment_orders`). Store the token in a secrets manager, never in the repo.

## 4. Shopify + AI / MCP landscape (critical for our agents)

| Component | What it is | Use for MyFirstDropshippingEmployee | Source |
|---|---|---|---|
| **Dev MCP server / Shopify AI Toolkit** (`@shopify/dev-mcp`) | Local MCP server giving coding agents Shopify docs, GraphQL schema introspection and code validation; works with Claude Code | Build & validate our agent tools/queries | [S36] |
| **Shopify AI Toolkit store management** | Store-management workflows through an authenticated Shopify CLI context | Possible path for agent store ops | [S36][S37] |
| **Storefront Catalog / Global Catalog MCP (UCP)** | Catalog search/lookup within one store or across Shopify merchants; replaces old Storefront MCP catalog tools at `/api/ucp/mcp` | Competitor & demand research (how many merchants sell X, at what price) | [S10][S11] |
| **Customer Accounts MCP** | OAuth-scoped customer tools (order status, etc.) | Future: customer-service agent | [S10] |
| **Shopify connector for Claude** (hosted MCP) | Official connector exposing store tools (GraphQL query/mutation, schema, inventory, collections, analytics) | Admin operations from Claude with user sign-in | [S37] |
| **Community Admin-API MCP servers** (e.g., `GeLi2001/shopify-mcp`) | Wrap Admin GraphQL (products, orders, inventory, metafields) | Prototyping only — not vetted by Shopify; audit before use | [S37][S38] |

**Recommended integration path:** build our own thin, typed MCP server ("dropship-ops MCP") wrapping the GraphQL Admin API with *only* the operations each agent needs, plus guardrails (price floors, max bulk size, dry-run mode). Use the Dev MCP during development to validate queries. This gives tighter permission control than a general-purpose server.

## 5. Recommended app stack (Phase 1)

| Need | App | Est. cost |
|---|---|---|
| Supplier catalog & order forwarding | Spocket or TopDawg + Shopify Collective | $0–$60/mo |
| Reviews (verified-buyer only) | Judge.me / Shopify Product Reviews | $0–$15/mo |
| Email/SMS marketing | Shopify Email / Klaviyo free tier | $0–$45/mo |
| Order tracking page | Native order status page or AfterShip / Parcel Panel | $0–$15/mo |
| Customer support inbox | Shopify Inbox (free) | $0 |
| Analytics | Shopify Analytics + GA4 | $0 |
| Legal policies | Shopify policy generator (then customize) | $0 |

Keep the app count low: each app adds theme/script weight (slower pages → lower conversion) and monthly fees.

## 6. Store setup checklist

- [ ] Shopify Payments enabled, payout bank verified, 2FA on owner account
- [ ] Domain purchased and connected
- [ ] Theme: fast, free OS 2.0 theme (e.g., Dawn) — mobile first
- [ ] Policies: refund, shipping (with real delivery windows), privacy, terms, contact page with business address & email
- [ ] Shipping profiles mirroring supplier shipping costs; free-shipping threshold set
- [ ] Sales tax registration where required (doc 09), Shopify Tax configured
- [ ] Custom app + API token for agents (least privilege)
- [ ] Webhooks configured to the agent orchestration endpoint
- [ ] Shopify Flow: high-risk order hold, low-stock alerts
- [ ] Meta/Google/TikTok sales channels connected with pixels/CAPI

## Sources
See [sources.md](sources.md): S10, S11, S26, S31–S38.
