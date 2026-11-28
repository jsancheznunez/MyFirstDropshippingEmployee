# MyFirstDropshippingEmployee — Knowledge Base

Foundational research for building an **automated Shopify dropshipping business** that sells **general products from reliable U.S.-based suppliers**, operated by an AI agent team (Claude + MCP) under human approval.

_Research compiled November 2026. Not legal, tax or financial advice — see disclaimers in each document._

## Executive summary

- **Market:** global dropshipping is projected to grow ~20%+ per year; North America ≈ $109B (2025). Entry is easy, so competition is intense ([01](01-market-research.md)).
- **Timing favors U.S. suppliers:** the U.S. de minimis exemption ended Aug 29, 2025, making overseas single-parcel dropshipping costlier; U.S. warehouses deliver in ~2–7 business days ([01](01-market-research.md), [03](03-us-suppliers.md)).
- **Supplier stack:** start with **Shopify Collective** (free) + one marketplace (**Spocket** or **TopDawg**), backup suppliers for every winner; Inventory Source / direct deals later ([03](03-us-suppliers.md)).
- **Economics are the main risk:** median Meta CPA (~$39–40) exceeds the contribution of a typical $45 single-item order. Profitability needs AOV ≥ $60 (bundles), top-quartile creative/conversion, and owned channels ([07](07-profitability-and-unit-economics.md), [10](10-marketing-strategy.md)).
- **Capital:** plan **$3,500–$7,500** to launch and test properly; fixed costs ~$170–$400/month ([08](08-startup-and-operating-costs.md)).
- **Compliance essentials:** FTC Mail Order Rule (truthful shipping times, delay notices), FTC fake-reviews rule, sales-tax nexus monitoring, CPSC/Prop 65 product screening, LLC + insurance ([09](09-legal-and-compliance.md)).
- **AI team:** an Orchestrator plus five specialists — **Product Research, Supplier Research, Profit Margin Analysis, Shopify Listing Manager, Order Monitoring** — built on the Claude Agent SDK with subagents, hooks and MCP servers, with **8 human approval checkpoints** for anything that spends money, publishes, or is irreversible ([13](13-agent-team-architecture.md), [14](14-workflows-and-approval-checkpoints.md)).

## Document index

### Business research
| # | Document | Contents |
|---|---|---|
| 01 | [Market Research](01-market-research.md) | Market size, growth, de minimis/tariffs, agentic commerce, customer segments |
| 02 | [Product Opportunities](02-product-opportunities.md) | Selection criteria, Product Opportunity Score, categories, validation process |
| 03 | [U.S. Suppliers](03-us-suppliers.md) | Supplier models, platform comparison & pricing, Supplier Reliability Score, due diligence |
| 04 | [Competitor Analysis](04-competitor-analysis.md) | Retail, dropshipper and automation-tool competitors; positioning |
| 05 | [Shopify Platform & Integrations](05-shopify-platform-and-integrations.md) | Plans & fees, APIs, rate limits, Shopify MCP landscape, app stack, setup checklist |
| 06 | [Claude AI & MCP Automation](06-claude-ai-and-mcp-automation.md) | Agent SDK, subagents, hooks, permissions, MCP servers, cost & safeguards |
| 07 | [Profitability & Unit Economics](07-profitability-and-unit-economics.md) | Per-order formula, worked examples, pricing rules, P&L targets |
| 08 | [Startup & Operating Costs](08-startup-and-operating-costs.md) | One-time, fixed and variable costs; recommended capital |
| 09 | [Legal & Compliance](09-legal-and-compliance.md) | Entity, sales tax, FTC rules, product safety, privacy, platform rules, checklist |
| 10 | [Marketing Strategy](10-marketing-strategy.md) | Benchmarks, channel plan, offers, email/SMS flows, kill/scale rules |
| 11 | [Order Fulfillment & Operations](11-order-fulfillment-and-operations.md) | Order flow, SLAs, inventory sync, exceptions, returns, KPIs |
| 12 | [Risk Register](12-risk-register.md) | 18 scored risks with mitigations and owners |

### AI agent team design
| # | Document | Contents |
|---|---|---|
| 13 | [Agent Team Architecture](13-agent-team-architecture.md) | Team structure, orchestrator, implementation blueprint, data model, success metrics |
| 14 | [Workflows & Approval Checkpoints](14-workflows-and-approval-checkpoints.md) | Autonomy levels, checkpoints CP1–CP8, end-to-end workflows, coordination rules |
| 15 | [Implementation Roadmap](15-implementation-roadmap.md) | Phased build plan and open questions for the Owner |

### Agent specifications
| Agent | Spec |
|---|---|
| 1. Product Research Agent | [agents/product-research-agent.md](agents/product-research-agent.md) |
| 2. Supplier Research Agent | [agents/supplier-research-agent.md](agents/supplier-research-agent.md) |
| 3. Profit Margin Analysis Agent | [agents/profit-margin-agent.md](agents/profit-margin-agent.md) |
| 4. Shopify Listing Manager Agent | [agents/listing-manager-agent.md](agents/listing-manager-agent.md) |
| 5. Order Monitoring Agent | [agents/order-monitoring-agent.md](agents/order-monitoring-agent.md) |

### Advisory experts
- [Expert Roster](expert-roster.md): 30 expert advisor roles (business, technical, operations, finance, legal, marketing, governance) plus 2 coordinating agents, with one-line job descriptions and a catalog of 35 shared skills showing which agents use each one.
- The roster is built as Claude Code project subagents in `.claude/agents/` and skills in `.claude/skills/`. See [CLAUDE.md](../CLAUDE.md) for how to ask the expert panel.
- [Agent Brains & Personalities](agent-brains.md): which model each agent runs on and why, plus each agent's name, voice and working style.
- Each agent reads its own knowledge folder, `knowledge/<agent-name>/`, before answering; see [knowledge/README.md](../knowledge/README.md).
- [How to Talk to Your Experts](how-to-talk-to-your-experts.md): how to ask one expert or the whole team, with example prompts that bring several experts together.

### References
- [Sources](sources.md) — all cited sources (S1–S53) with URLs and reliability notes.

## How to use this knowledge base
- **Building agents:** start with docs 13 → 14 → the agent specs; pull thresholds from 02, 03, 07, 10 into `policies.yaml`.
- **Business decisions:** 07 and 08 for money, 09 for compliance, 12 for risks.
- **Keeping it current:** prices and benchmarks change; re-verify against [sources](sources.md) before acting and update the docs with the date.
