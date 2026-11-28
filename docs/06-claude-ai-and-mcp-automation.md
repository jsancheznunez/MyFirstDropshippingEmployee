# 06 — Claude AI & MCP Automation Tooling

This document summarizes the Anthropic/Claude building blocks we will use to implement the MyFirstDropshippingEmployee agent team (architecture in [13-agent-team-architecture.md](13-agent-team-architecture.md)).

## 1. Building blocks

| Building block | What it gives us | Source |
|---|---|---|
| **Claude Agent SDK** (Python & TypeScript) | The same agent loop that powers Claude Code, as a library: built-in tools, **subagents**, **hooks**, **MCP**, **permissions**, sessions, skills, memory, plugins | [S39][S40] |
| **Subagents** | Specialized agents with their own system prompt, tool allow-list, model and permission mode; the orchestrator delegates tasks to them | [S41] |
| **Hooks** (`PreToolUse`, `PostToolUse`, etc.) | Deterministic code that runs before/after tool calls; can **deny**, **ask** (require approval) or allow. Hook denials apply in every permission mode | [S40][S42] |
| **Permissions / `canUseTool` callback** | Rule-based allow/deny/ask per tool; "ask" rules fall through to our approval callback even in bypass mode | [S40] |
| **MCP (Model Context Protocol)** | Standard way to give agents tools: Shopify servers, our own "dropship-ops" server, supplier APIs, Google Sheets/DB, Slack/email | [S36][S10] |
| **Claude Code** | Developer environment to build and test the agents; runs the Shopify Dev MCP | [S36] |
| **Claude API (Messages, tool use, prompt caching, batch)** | Low-level API if we need custom loops; prompt caching reduces cost for repeated long system prompts/catalog context | Anthropic docs |
| **Claude models** | Use the most capable current model (Claude Opus 5.5) for the orchestrator & high-stakes decisions; Sonnet 5.5 for routine agent work (listing copy, supplier comparisons); Haiku 5.5 for high-volume, simple classification (order-status triage) | Anthropic model docs |

## 2. MCP servers the team will use

| MCP server | Purpose | Used by | Access level |
|---|---|---|---|
| `dropship-ops` (**we build**) | Typed wrapper over Shopify GraphQL Admin API: draft products, update prices/inventory, read orders, create fulfillments, tag orders | Listing Manager, Order Monitor, Margin | Write, behind hooks/approvals |
| Shopify Dev MCP (`@shopify/dev-mcp`) | Docs/schema/validation while developing | Developers (Claude Code) | Read-only |
| Shopify Catalog MCP (Global/Storefront Catalog via UCP) | Market & competitor product/price lookups | Product Research | Read-only |
| Supplier connectors (we build per supplier: Spocket/TopDawg/Syncee APIs or CSV feeds where available) | Catalog search, stock, cost, processing time, order status | Supplier Research, Order Monitor | Read; write only for order placement if not automated by supplier app |
| Data store (SQLite/Postgres MCP or Google Sheets) | Product pipeline, scores, decisions log, P&L | All | Read/write |
| Web research (fetch/search MCP) | Trends, Amazon price checks, Ad Library research | Product Research, Supplier Research | Read-only |
| Notifications (Slack/email/Telegram) | Approval requests & alerts to the human owner | Orchestrator | Write (messages only) |

**Security rules for MCP:** least-privilege tokens per server; no community MCP server with write access to production without code review; secrets in environment/secret manager; every write tool supports `dry_run`; log every call (who/what/when/result).

## 3. Approval mechanics (human-in-the-loop)

Three layers, from strictest to loosest:

1. **Hard deny (hooks):** e.g., `PreToolUse` hook denies `update_price` if new price < cost × 1.3 floor, denies deleting products, denies refunds > $X, denies any call outside business-hours policy if configured.
2. **Ask (approval queue):** tools marked "requires approval" (publish product, change supplier, refund, cancel order, spend money) create an *approval request* (Slack/email/dashboard) with a summary, data and a one-click approve/reject. The agent pauses or continues with other work until the decision returns.
3. **Allow (autonomous):** low-risk, reversible actions (read data, draft listings, tag orders, send tracking emails using approved templates, sync inventory within rules).

Detailed checkpoint matrix: [14-workflows-and-approval-checkpoints.md](14-workflows-and-approval-checkpoints.md).

## 4. Orchestration patterns

- **Scheduled runs:** cron/scheduler triggers the orchestrator (e.g., daily product research at 06:00, inventory sync hourly, order sweep every 30 min).
- **Event-driven runs:** Shopify webhooks (`orders/create`, `inventory_levels/update`, `fulfillments/create`, `refunds/create`) and supplier webhooks hit a small HTTP service that enqueues a job → orchestrator dispatches to the right subagent.
- **Deterministic first:** anything that is a pure rule (e.g., "if stock < 5, set to 0 and unpublish") is plain code or Shopify Flow; Claude is used where judgment, language or multi-source reasoning is needed. This lowers cost and failure modes.
- **Structured outputs:** each subagent returns JSON matching a schema (product candidate, supplier score, price decision, exception report) so the orchestrator and hooks can validate before acting.
- **Memory / state:** decisions, scores and outcomes stored in the database (not just in conversation context) so the team learns over time (e.g., which supplier was late).

## 5. Cost considerations

- Claude usage is billed per token by model; check the current Anthropic pricing page before budgeting. Keep costs low by: routing simple tasks to smaller models, prompt caching of long static instructions, batching (Message Batches API) for non-urgent bulk jobs (e.g., rewriting 200 listings), and deterministic code for rules.
- Planning budget for Phase 1 (estimate): **$30–$150/month** of API usage for a store with < 100 products and < 300 orders/month; re-estimate with real token logs after week 2.

## 6. Limitations & safeguards

- LLMs can hallucinate product facts → listing copy must be generated **only from supplier-provided specs** and flagged where data is missing; no invented certifications, materials or claims.
- Prompt injection risk from scraped web pages/supplier descriptions → treat external text as data; hooks enforce actions regardless of model output.
- API outages → orchestrator must degrade gracefully (queue jobs, alert human).
- Legal/compliance decisions (doc 09) always go to the human.

## Sources
See [sources.md](sources.md): S10, S36, S39–S42.
