# 13 — MyFirstDropshippingEmployee: AI Agent Team Architecture

## 1. Vision

**MyFirstDropshippingEmployee** is a team of specialized Claude agents that runs day-to-day operations of a U.S.-supplier Shopify dropshipping store, while a human **Owner** keeps control of every decision that spends money, changes what customers see, or is hard to reverse.

Design principles:
1. **Human approval for money, publishing, and irreversible actions.**
2. **Deterministic guardrails in code** (hooks), not just in prompts.
3. **Single source of truth** — a database of products, suppliers, scores, decisions and outcomes.
4. **Narrow tools per agent** (least privilege).
5. **Everything logged & explainable** — each decision stores inputs, reasoning summary and result.
6. **Rules in code, judgment in Claude** — use LLMs where reasoning/language is required.

## 2. Team overview

```
                         ┌──────────────────────────┐
                         │        OWNER (human)     │
                         │ approvals · policies ·   │
                         │ weekly review            │
                         └────────────▲─────────────┘
                                      │ approval requests / reports
                         ┌────────────┴─────────────┐
   Scheduler ───────────►│   ORCHESTRATOR ("Ops     │◄────── Shopify & supplier
   (cron)                │   Manager", Claude)      │        webhooks (event queue)
                         └──┬──────┬──────┬──────┬──┘
                            │      │      │      │      │
          ┌─────────────────┘      │      │      │      └──────────────────┐
          ▼                        ▼      ▼      ▼                         ▼
 ┌────────────────┐ ┌────────────────┐ ┌──────────────┐ ┌──────────────────┐ ┌────────────────┐
 │ 1. Product     │ │ 2. Supplier    │ │ 3. Profit    │ │ 4. Shopify       │ │ 5. Order       │
 │ Research Agent │ │ Research Agent │ │ Margin Agent │ │ Listing Manager  │ │ Monitoring     │
 └───────┬────────┘ └───────┬────────┘ └──────┬───────┘ └────────┬─────────┘ └───────┬────────┘
         │ web/trends,      │ supplier       │ costs,          │ dropship-ops      │ orders,
         │ catalog MCP      │ connectors     │ fees, ads data  │ MCP (Shopify)     │ tracking,
         ▼                  ▼                ▼                 ▼                   ▼ supplier status
 ┌──────────────────────────────────────────────────────────────────────────────────────────────┐
 │  Shared data store: products · candidates · suppliers · scores · prices · orders · exceptions │
 │  · approvals · decision log · KPIs                                                            │
 └──────────────────────────────────────────────────────────────────────────────────────────────┘
```

## 3. Agent roster

| # | Agent | Mission | Model tier | Key outputs | Detail |
|---|---|---|---|---|---|
| 0 | **Orchestrator (Ops Manager)** | Plans work, dispatches to specialists, enforces workflow order, assembles approval requests, reports to Owner | Most capable (Opus) | Daily/weekly reports, approval packets | below |
| 1 | **Product Research Agent** | Find and score product opportunities | Sonnet (Opus for final shortlist) | Product candidate dossiers with POS score | [agents/product-research-agent.md](agents/product-research-agent.md) |
| 2 | **Supplier Research Agent** | Find, vet and score U.S. suppliers per product; maintain backups | Sonnet | Supplier comparison, SRS score, recommendation | [agents/supplier-research-agent.md](agents/supplier-research-agent.md) |
| 3 | **Profit Margin Analysis Agent** | Unit economics, pricing, break-even CPA/ROAS, cost-change monitoring, P&L | Sonnet + deterministic calculator | Price decisions, margin reports, kill/scale flags | [agents/profit-margin-agent.md](agents/profit-margin-agent.md) |
| 4 | **Shopify Listing Manager Agent** | Import products, write listings, manage collections, SEO, inventory sync rules, publish after approval | Sonnet (Haiku for alt-text/bulk) | Draft listings, publish actions, catalog health report | [agents/listing-manager-agent.md](agents/listing-manager-agent.md) |
| 5 | **Order Monitoring Agent** | Watch every order from payment to delivery; exceptions; customer notices; compliance reports | Haiku for triage, Sonnet for exceptions | Exception tickets, delay notices, SLA & nexus reports | [agents/order-monitoring-agent.md](agents/order-monitoring-agent.md) |

## 4. Orchestrator responsibilities

- Runs scheduled pipelines (doc 14) and reacts to events from the queue.
- Delegates to subagents with a precise task + expected JSON schema; validates outputs.
- Merges results into **approval packets** (e.g., "Approve 3 new products": dossier + supplier + price + draft listing preview).
- Tracks state machine of each product: `idea → candidate → supplier_matched → priced → draft_listed → approved → live → (scaling | paused | killed)`.
- Sends **daily digest** (orders, exceptions, margin, pending approvals) and **weekly review** (product performance, supplier scores, recommendations).
- Escalates anything outside policy to the Owner.

## 5. Implementation blueprint (Claude Agent SDK)

```
myfirstdropshippingemployee/
├── orchestrator/              # Agent SDK app: main agent + subagent definitions
│   ├── agents/                # subagent prompts (markdown) + tool allow-lists
│   ├── hooks/                 # PreToolUse/PostToolUse guardrails (price floors, approval gates)
│   ├── schemas/               # JSON schemas for agent outputs
│   └── policies.yaml          # thresholds: margins, budgets, auto-approve limits, blocklists
├── mcp-servers/
│   ├── dropship-ops/          # Shopify GraphQL Admin wrapper (typed, least privilege, dry-run)
│   ├── suppliers/             # Spocket/TopDawg/Syncee/Collective connectors or feed parsers
│   └── research/              # trends, ad library, price checks (read-only)
├── services/
│   ├── webhook-receiver/      # Shopify & supplier webhooks → queue
│   ├── scheduler/             # cron jobs
│   └── approvals/             # approval queue + Slack/email/dashboard UI
├── db/                        # schema & migrations (products, suppliers, orders, decisions…)
└── docs/                      # this knowledge base
```

- **Subagents** defined with name, description, system prompt, allowed tools (MCP tool names), model and permission mode [S41].
- **Hooks** enforce policies in `policies.yaml` before any write tool executes [S40][S42].
- **Approval-required tools** route to the approvals service via the SDK permission callback (`canUseTool`) — the Owner's decision returns to the agent [S40].
- **Dev loop:** build in Claude Code with the Shopify Dev MCP for schema validation [S36]; test against a **Shopify development store** before production.

## 6. Data model (core tables)

| Table | Key fields |
|---|---|
| `product_candidates` | id, title, category, source_signals, POS score & breakdown, status, compliance_flags |
| `suppliers` | id, platform, name, ship_from, processing_days, SRS score, policies, contact |
| `supplier_offers` | candidate_id, supplier_id, sku, cost, shipping_cost, stock, last_sync |
| `pricing_decisions` | product_id, cost inputs, price, compare_at, CM1, break-even CPA/ROAS, approved_by |
| `listings` | product_id, shopify_product_id, status (draft/live/paused), content version |
| `orders` | shopify_order_id, supplier_order_id, status, SLA timestamps, tracking, exceptions |
| `exceptions` | order_id, type, severity, action_taken, approval_id, resolved_at |
| `approvals` | id, type, payload, requested_at, decided_by, decision, decided_at |
| `decision_log` | agent, action, inputs hash, rationale summary, result, timestamp |
| `kpis_daily` | revenue, orders, AOV, CM1, ad spend, ROAS, refunds, late shipments |

## 7. Success metrics for the agent team

| Metric | Target |
|---|---|
| Owner time spent on operations | ≤ 30 min/day by month 3 |
| Product candidates evaluated per week | ≥ 20, with ≥ 3 approved for testing |
| Listing time from approval to live | < 1 hour |
| Orders processed without manual touch | ≥ 90% |
| Exceptions detected before customer complains | ≥ 80% |
| Agent errors reaching customers | 0 critical |

## Sources
See [sources.md](sources.md): S36, S39–S42.
