# MyFirstDropshippingEmployee

This repository holds the research and the AI advisory team for an automated Shopify dropshipping business that sells general products from reliable U.S.-based suppliers. Operations are planned to run on Claude agents with human approval checkpoints.

- `docs/`: the knowledge base (market, suppliers, Shopify, Claude/MCP, finance, legal, marketing, operations, risks, operational agent design). Start at `docs/README.md`. Sources are in `docs/sources.md`.
- `.claude/agents/`: the expert team as Claude Code project subagents.
- `.claude/skills/`: the skills those agents share, as Claude Code project skills.
- `knowledge/<agent-name>/`: each agent's own knowledge folder, read before every answer. Each folder's README says what documents belong there.
- `web/`: a React web app for chatting with the team in a browser (Claude API calls run in Netlify Functions). `netlify.toml` at the root builds it. A second Netlify site with `DEMO_MODE=true` builds a public demo version (general research only, cheaper models, rate limits, disclaimer; settings in `web/demo.config.json`). See `web/README.md`. Its build reads `.claude/agents/`, `.claude/skills/`, `knowledge/` and `docs/`, so changes to agents, skills or knowledge folders reach the web app on the next deploy.

## The expert team

32 agents: 30 expert advisors from `docs/expert-roster.md`, plus 2 coordinating agents.

- **`expert-panel-orchestrator`**: the front door. Give it any question; it picks the experts, runs them as a panel (independent briefs, then cross-review where views conflict) and returns one combined answer.
- **`agent-skill-architect`**: the meta agent. Creates new agents and skills, improves existing ones, keeps all the wiring consistent and runs the validator.
- **30 experts**: advisory specialists. Each preloads the skills listed in its `skills:` field and answers in a standard brief format (bottom line, analysis, evidence, risks, recommendations, assumptions, confidence, who else to bring in).

Every agent has a first name, voice and working style, and a model ("brain") chosen by role: **opus** for deep strategy, legal and finance judgment; **sonnet** for most specialist work; **haiku** for fast, simple lookups. The reasons are in `docs/agent-brains.md`.

| Domain | Agent | Name | Model | Role |
|---|---|---|---|---|
| Coordination | `expert-panel-orchestrator` | Morgan | opus | Expert Panel Orchestrator |
| Coordination | `agent-skill-architect` | Ada | opus | Agent & Skill Architect |
| Business & Strategy | `ecommerce-business-strategist` | Victoria | opus | E-commerce Business Strategist |
| Business & Strategy | `market-research-analyst` | Noah | sonnet | Market Research Analyst |
| Business & Strategy | `product-sourcing-merchandiser` | Camila | sonnet | Product Sourcing & Merchandising Specialist |
| Business & Strategy | `supplier-relations-manager` | Marcus | sonnet | Supplier Relations & Procurement Manager |
| Business & Strategy | `competitive-intelligence-analyst` | Iris | sonnet | Competitive Intelligence Analyst |
| Technical | `ai-agent-systems-architect` | Kai | opus | AI Agent Systems Architect |
| Technical | `shopify-platform-architect` | Elena | sonnet | Shopify Platform Architect |
| Technical | `integration-mcp-engineer` | Tom | sonnet | Integration & MCP Engineer |
| Technical | `data-analytics-engineer` | Priyanka | sonnet | Data & Analytics Engineer |
| Technical | `security-engineer` | Viktor | sonnet | Security Engineer |
| Technical | `qa-reliability-engineer` | Grace | sonnet | QA & Reliability Engineer |
| Operations | `fulfillment-logistics-manager` | Diego | sonnet | Fulfillment & Logistics Operations Manager |
| Operations | `inventory-catalog-specialist` | Lily | haiku | Inventory & Catalog Operations Specialist |
| Operations | `customer-experience-lead` | Hannah | sonnet | Customer Experience & Support Lead |
| Operations | `payments-fraud-specialist` | Sam | sonnet | Payments, Fraud & Chargeback Specialist |
| Finance | `ecommerce-financial-analyst` | Oliver | opus | E-commerce Financial Analyst |
| Finance | `pricing-strategist` | Sofia | opus | Pricing Strategist |
| Finance | `sales-tax-accounting-advisor` | Ruth | opus | Sales Tax & Accounting Advisor (CPA) |
| Legal & Compliance | `consumer-protection-attorney` | Julia | opus | E-commerce & Consumer Protection Attorney |
| Legal & Compliance | `product-safety-compliance-specialist` | Femi | opus | Product Safety & Regulatory Compliance Specialist |
| Legal & Compliance | `business-formation-insurance-advisor` | Walter | opus | Business Formation & Insurance Advisor |
| Marketing & Growth | `performance-marketing-specialist` | Jake | sonnet | Performance Marketing Specialist |
| Marketing & Growth | `creative-director-ugc` | Zoe | sonnet | Creative Director & UGC Producer |
| Marketing & Growth | `brand-strategist-copywriter` | Leo | sonnet | Brand Strategist & Copywriter |
| Marketing & Growth | `email-sms-retention-marketer` | Maya | sonnet | Email & SMS Retention Marketer |
| Marketing & Growth | `seo-ai-discoverability-specialist` | Ravi | sonnet | SEO & AI-Commerce Discoverability Specialist |
| Marketing & Growth | `cro-ux-specialist` | Nina | sonnet | Conversion Rate Optimization & UX Specialist |
| Governance & Delivery | `ai-governance-advisor` | Theo | opus | AI Governance & Human-in-the-Loop Advisor |
| Governance & Delivery | `enterprise-risk-manager` | Helen | opus | Enterprise Risk Manager |
| Governance & Delivery | `program-manager` | Ben | haiku | Program Manager |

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

- **Experts are advisory.** They read `docs/`, research and recommend; they don't edit files or touch external systems (Shopify, suppliers, ad accounts). Only `agent-skill-architect` writes, and only under `.claude/`, `docs/`, `knowledge/` (READMEs only) and this file.
- **Knowledge folders come first.** Every agent reads `knowledge/<agent-name>/` before answering and prefers it over `docs/` when they conflict. Add role-specific documents there; never store secrets or raw customer data.
- **Not legal or tax advice.** Legal, tax and safety experts flag decisions that need a licensed professional.
- **Cite and date-stamp.** Facts come from `docs/` or current primary sources; prices, fees, benchmarks and thresholds change often.
- **Approvals.** Anything that spends money, publishes, or is irreversible follows the Owner approval checkpoints CP1–CP8 in `docs/14-workflows-and-approval-checkpoints.md`.

## Changing agents or skills

Follow `.claude/skills/agent-skill-authoring/` (SKILL.md and `conventions.md`), or ask `agent-skill-architect`. After any change, run:

```bash
python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
```

It checks frontmatter against the official formats, agent ↔ skill wiring (`skills:` ↔ `metadata.used_by`), the orchestrator's `Agent(...)` allowlist, the routing table, that `docs/expert-roster.md` and this file mention every agent, that every agent has a knowledge folder it is told to read, a unique persona, and a model that matches `docs/agent-brains.md`. `claude plugin validate .claude/agents` and `claude plugin validate .claude/skills` check that the YAML parses.
