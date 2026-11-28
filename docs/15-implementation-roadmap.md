# 15 — Implementation Roadmap (Next Phase)

This research is the foundation for building the multi-agent operation. Proposed phases:

## Phase 0 — Business setup (Weeks 1–2, mostly human)
- [ ] Form LLC, EIN, bank account, home-state sales tax permit (doc 09)
- [ ] Create Shopify store (Basic) + Shopify Payments; development store for agent testing
- [ ] Choose supplier stack: trial Spocket & TopDawg; install Shopify Collective (doc 03)
- [ ] Draft brand basics, policies, approved customer email templates
- [ ] Write `policies.yaml` v1 (categories, blocklist, margin floors, auto-approve limits)

## Phase 1 — Foundations (Weeks 2–4)
- [ ] Repo scaffolding per doc 13 §5; database schema (doc 13 §6)
- [ ] `dropship-ops` MCP server (read tools first; then draft-only writes) validated with Shopify Dev MCP
- [ ] Webhook receiver + queue; scheduler
- [ ] Approvals service (Slack or email + simple web dashboard)
- [ ] Orchestrator skeleton with Agent SDK; hooks for price floor, blocklist, kill switch

## Phase 2 — Agents MVP (Weeks 4–8)
- [ ] Product Research Agent (read-only tools) → CP1 packets
- [ ] Supplier Research Agent (supplier catalog connectors) → CP2 packets
- [ ] Profit Margin Agent with deterministic calculator → pricing decisions
- [ ] Listing Manager Agent: draft listings + CP4 publish flow
- [ ] Order Monitoring Agent: SLA sweeps, exceptions, daily digest
- [ ] End-to-end test in development store (bogus gateway orders)

## Phase 3 — Launch & learn (Weeks 8–12)
- [ ] Launch 10–20 products; organic + small paid tests (doc 10)
- [ ] Tune scores/thresholds with real data; measure agent KPIs (doc 13 §7)
- [ ] Add nexus & FTC evidence reports

## Phase 4 — Scale (Month 4+)
- [ ] Backup suppliers for all winners; direct supplier agreements for top SKUs
- [ ] Optional Marketing Agent with strict budget caps & approvals
- [ ] Customer Service Agent (Customer Accounts MCP, approved responses)
- [ ] Consider niche spin-off store for the winning category

## Open questions for the Owner
1. Home state (affects LLC cost, sales tax registration)?
2. Approval channel preference (Slack, email, SMS, dashboard)?
3. Auto-refund limit and auto price-change band?
4. Initial capital and monthly ad budget (doc 08 suggests $3.5k–$7.5k total start)?
5. Preferred initial categories from doc 02 §3?
