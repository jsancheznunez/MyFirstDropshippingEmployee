# 12 — Business Risk Register

Likelihood (L) and Impact (I): 1 = low … 5 = high. Score = L × I.

| # | Risk | L | I | Score | Mitigation | Owner (agent / human) |
|---|---|---|---|---|---|---|
| R1 | Paid ads unprofitable (CPA > break-even) | 4 | 4 | 16 | Strict kill rules, AOV bundles, organic testing first, budget caps (doc 10) | Margin Agent + Owner |
| R2 | Supplier stock-out → oversell | 4 | 3 | 12 | Safety buffer, hourly sync, backup suppliers, auto sold-out | Order Monitor + Supplier Agent |
| R3 | Supplier shipping delays → FTC Mail Order Rule exposure, refunds, chargebacks | 3 | 4 | 12 | Truthful delivery promise from observed data, delay-option emails, SLA alerts | Order Monitor |
| R4 | Product saturation / copycats | 5 | 2 | 10 | Continuous product pipeline, branding, bundles, speed | Product Research |
| R5 | Payment processor hold / Shopify Payments reserve | 2 | 5 | 10 | Low chargebacks, clear policies, avoid restricted products, fast fulfillment | Owner |
| R6 | Product liability claim / unsafe product | 2 | 5 | 10 | Category blocklist, recall checks, insurance, LLC | Product Research + Owner |
| R7 | Tariff-driven supplier price increases | 4 | 3 | 12 | Daily cost monitoring, auto re-price within rules, diversify suppliers | Margin Agent |
| R8 | Sales tax non-compliance (nexus crossed unnoticed) | 3 | 3 | 9 | Shopify Tax, monthly nexus report, CPA | Order Monitor + Owner |
| R9 | AI agent error (wrong price, publishing bad listing, mass update) | 3 | 4 | 12 | Hooks with hard floors, dry-run, approval gates, rate limits on bulk changes, audit log, rollback | Orchestrator |
| R10 | Hallucinated or non-compliant claims in copy | 3 | 3 | 9 | Spec-grounded generation, claims checklist, human approval before publish | Listing Manager |
| R11 | Prompt injection via supplier/web content | 2 | 4 | 8 | Treat external text as data, tool permissions enforced by code, no secrets in context | Orchestrator |
| R12 | API credential leak | 2 | 5 | 10 | Secrets manager, least-privilege scopes, rotation, no tokens in repo | Owner |
| R13 | Platform policy change (Shopify, Meta, supplier apps) | 3 | 3 | 9 | Multi-channel marketing, abstraction layer over suppliers | Owner |
| R14 | Cash-flow squeeze while scaling | 3 | 3 | 9 | Cash forecast, scale budgets gradually | Margin Agent |
| R15 | IP / trademark infringement claim | 2 | 4 | 8 | Supplier-licensed images only, brand-name blocklist | Listing Manager |
| R16 | Chargebacks / friendly fraud | 3 | 3 | 9 | Risk holds, delivery confirmation, signature for high-value orders, evidence packs | Order Monitor |
| R17 | Supplier exits platform / bankruptcy | 2 | 3 | 6 | Backup suppliers, no large prepaid balances | Supplier Agent |
| R18 | Low trust / low conversion for new general store | 4 | 3 | 12 | Curated categories, reviews, clear policies, fast shipping messaging | Listing Manager + Owner |

## Top risks to address first
1. **R1 ad profitability** — solved by unit-economics gating (doc 07) and testing discipline.
2. **R9 agent errors** — solved by guardrails-by-design (doc 13 & 14): no irreversible or money-moving action without approval.
3. **R2/R3 fulfillment reliability** — solved by Order Monitoring Agent SLAs and backup suppliers.
4. **R7 tariff price creep** — solved by daily cost monitoring.
