# MyFirstDropshippingEmployee

This repository holds the research and the AI advisory team for an automated Shopify dropshipping business that sells general products from reliable U.S.-based suppliers. Operations are planned to run on Claude agents with human approval checkpoints.

- `docs/`: the knowledge base (market, suppliers, Shopify, Claude/MCP, finance, legal, marketing, operations, risks, operational agent design). Start at `docs/README.md`. Sources are in `docs/sources.md`.
- `.claude/agents/`: the expert team as Claude Code project subagents.
- `.claude/skills/`: the skills those agents share, as Claude Code project skills.

## The expert team

32 agents: 30 expert advisors from `docs/expert-roster.md`, plus 2 coordinating agents.

- **`expert-panel-orchestrator`**: the front door. Give it any question; it picks the experts, runs them as a panel (independent briefs, then cross-review where views conflict) and returns one combined answer.
- **`agent-skill-architect`**: the meta agent. Creates new agents and skills, improves existing ones, keeps all the wiring consistent and runs the validator.
- **30 experts**: advisory specialists. Each preloads the skills listed in its `skills:` field and answers in a standard brief format (bottom line, analysis, evidence, risks, recommendations, assumptions, confidence, who else to bring in).

| Domain | Agent | Role |
|---|---|---|
| Coordination | `expert-panel-orchestrator` | Expert Panel Orchestrator |
| Coordination | `agent-skill-architect` | Agent & Skill Architect |
| Business & Strategy | `ecommerce-business-strategist` | E-commerce Business Strategist |
| Business & Strategy | `market-research-analyst` | Market Research Analyst |
| Business & Strategy | `product-sourcing-merchandiser` | Product Sourcing & Merchandising Specialist |
| Business & Strategy | `supplier-relations-manager` | Supplier Relations & Procurement Manager |
| Business & Strategy | `competitive-intelligence-analyst` | Competitive Intelligence Analyst |
| Technical | `ai-agent-systems-architect` | AI Agent Systems Architect |
| Technical | `shopify-platform-architect` | Shopify Platform Architect |
| Technical | `integration-mcp-engineer` | Integration & MCP Engineer |
| Technical | `data-analytics-engineer` | Data & Analytics Engineer |
| Technical | `security-engineer` | Security Engineer |
| Technical | `qa-reliability-engineer` | QA & Reliability Engineer |
| Operations | `fulfillment-logistics-manager` | Fulfillment & Logistics Operations Manager |
| Operations | `inventory-catalog-specialist` | Inventory & Catalog Operations Specialist |
| Operations | `customer-experience-lead` | Customer Experience & Support Lead |
| Operations | `payments-fraud-specialist` | Payments, Fraud & Chargeback Specialist |
| Finance | `ecommerce-financial-analyst` | E-commerce Financial Analyst |
| Finance | `pricing-strategist` | Pricing Strategist |
| Finance | `sales-tax-accounting-advisor` | Sales Tax & Accounting Advisor (CPA) |
| Legal & Compliance | `consumer-protection-attorney` | E-commerce & Consumer Protection Attorney |
| Legal & Compliance | `product-safety-compliance-specialist` | Product Safety & Regulatory Compliance Specialist |
| Legal & Compliance | `business-formation-insurance-advisor` | Business Formation & Insurance Advisor |
| Marketing & Growth | `performance-marketing-specialist` | Performance Marketing Specialist |
| Marketing & Growth | `creative-director-ugc` | Creative Director & UGC Producer |
| Marketing & Growth | `brand-strategist-copywriter` | Brand Strategist & Copywriter |
| Marketing & Growth | `email-sms-retention-marketer` | Email & SMS Retention Marketer |
| Marketing & Growth | `seo-ai-discoverability-specialist` | SEO & AI-Commerce Discoverability Specialist |
| Marketing & Growth | `cro-ux-specialist` | Conversion Rate Optimization & UX Specialist |
| Governance & Delivery | `ai-governance-advisor` | AI Governance & Human-in-the-Loop Advisor |
| Governance & Delivery | `enterprise-risk-manager` | Enterprise Risk Manager |
| Governance & Delivery | `program-manager` | Program Manager |

The skill catalog (35 skills, with which agents use each) is in `docs/expert-roster.md` §2. Each skill's `metadata.used_by` lists its agents.

## How to use it

Full guide with example prompts: `docs/how-to-talk-to-your-experts.md`.

- **Ask the panel (recommended):** `@expert-panel-orchestrator Should we add a pet-grooming category for Q1?` or just say "ask the expert panel …".
- **Run a whole session as the orchestrator:** `claude --agent expert-panel-orchestrator`
- **Ask one expert directly:** `@pricing-strategist What price should a $12-cost item with $5 shipping sell at?`
- **Use a skill yourself:** type `/unit-economics-pricing`, `/sales-tax-nexus`, etc.
- **Grow or improve the team:** `@agent-skill-architect Add an Amazon marketplace expert` or `@agent-skill-architect Tighten the paid-media kill rules using the latest benchmarks`.

The orchestrator convenes experts as nested subagents. Claude Code allows nesting up to three levels below the main conversation by default (`CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH`), so calling the orchestrator from the main conversation leaves room for its experts. If the orchestrator reports that it couldn't spawn experts, start the session with `claude --agent expert-panel-orchestrator` instead.

## Rules for working in this repo

- **Experts are advisory.** They read `docs/`, research and recommend; they don't edit files or touch external systems (Shopify, suppliers, ad accounts). Only `agent-skill-architect` writes, and only under `.claude/`, `docs/` and this file.
- **Not legal or tax advice.** Legal, tax and safety experts flag decisions that need a licensed professional.
- **Cite and date-stamp.** Facts come from `docs/` or current primary sources; prices, fees, benchmarks and thresholds change often.
- **Approvals.** Anything that spends money, publishes, or is irreversible follows the Owner approval checkpoints CP1–CP8 in `docs/14-workflows-and-approval-checkpoints.md`.

## Changing agents or skills

Follow `.claude/skills/agent-skill-authoring/` (SKILL.md and `conventions.md`), or ask `agent-skill-architect`. After any change, run:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```

It checks frontmatter against the official formats, agent ↔ skill wiring (`skills:` ↔ `metadata.used_by`), the orchestrator's `Agent(...)` allowlist, the routing table, and that `docs/expert-roster.md` and this file mention every agent. `claude plugin validate .claude/agents` and `claude plugin validate .claude/skills` check that the YAML parses.
