# How to Talk to Your Experts

A quick guide to asking the MyFirstDropshippingEmployee advisory team questions in Claude Code. The team is described in [CLAUDE.md](../CLAUDE.md) and [expert-roster.md](expert-roster.md).

Run Claude Code from the root of this repository so it loads the agents in `.claude/agents/` and the skills in `.claude/skills/`.

## 1. Ask one specific expert

Use this when the question clearly belongs to one domain. You get that expert's brief directly, with no panel.

**@-mention the agent** (type `@` and pick it from the list):

```text
@pricing-strategist A supplier sells a silicone sink organizer for $8.20 plus $4.80 shipping. What should we charge, and should we offer a 2-pack?
```

**Or name it in plain words:**

```text
Use the sales-tax-accounting-advisor agent: we're an LLC in Florida with $40k of sales into Texas and $85k into Georgia this year. Where do we need to register?
```

**Or run a whole session as that expert:**

```bash
claude --agent consumer-protection-attorney
```

Agent names are listed in [CLAUDE.md](../CLAUDE.md) and in the "Agent file" column of [expert-roster.md](expert-roster.md).

## 2. Ask the whole team

Send the question to the **`expert-panel-orchestrator`**. It reads the question, picks the experts who should weigh in, runs them in parallel, sends conflicting views back for cross-review, and returns **one combined answer**. The answer lists the panel it used, where experts disagreed, and anything that needs your approval or a licensed professional.

**@-mention the orchestrator:**

```text
@expert-panel-orchestrator Are we ready to launch our first 10 products next month? What's missing?
```

**Or just ask for the panel in plain words:**

```text
Ask the expert panel: what are the three biggest risks to this business in its first 90 days, and what should we do about each?
```

**Or make the whole session the orchestrator** (recommended for long working sessions, and the fallback if it ever reports it couldn't spawn experts):

```bash
claude --agent expert-panel-orchestrator
```

**Or run one question without an interactive session:**

```bash
claude -p --agent expert-panel-orchestrator "Should we start on Shopify Basic or Grow, given we expect about 150 orders a month?"
```

In a `claude -p` run there's no one to approve tool prompts, so experts can't use web search unless you allow `WebSearch` and `WebFetch` in the project's settings. Without them, the panel answers from `docs/` and flags anything it couldn't check live.

**About "the whole team":** the orchestrator deliberately picks the smallest panel that covers the question (usually 2–5 experts, up to 8), because that is faster, cheaper and gives sharper answers. If you really want every domain represented, say so, for example *"Convene experts from every domain (business, technical, operations, finance, legal, marketing, governance) for a full review of the plan in docs/15-implementation-roadmap.md."* Expect that to take noticeably longer and cost more.

## 3. Example prompts that bring several experts together

Each of these needs several domains, so the orchestrator will convene a panel and merge the results. The expected panel is a guide; the orchestrator decides based on the question.

### Example 1: Product go/no-go

```text
@expert-panel-orchestrator We're considering a stainless-steel pet water fountain from a TopDawg supplier in Ohio: $16.50 cost, $6.95 shipping, 2–3 day processing, ships in about 4–6 days. Should we list it, at what price, and what should the product page and ads avoid claiming?
```

**Likely panel:** product-sourcing-merchandiser, supplier-relations-manager, pricing-strategist, product-safety-compliance-specialist, consumer-protection-attorney.
**You get:** a go/no-go, a price and bundle with the margin math, supplier checks to run, and claims to avoid (for example health claims about pets).

### Example 2: Ads are losing money

```text
@expert-panel-orchestrator Our first Meta test spent $240 on a $34.99 car trunk organizer: 3,100 link clicks, 9 add-to-carts, 2 purchases. CPM is $18. Is the problem the ads, the product page, the price, or the product itself? Should we kill it, fix it, or scale it?
```

**Likely panel:** performance-marketing-specialist, cro-ux-specialist, ecommerce-financial-analyst, creative-director-ugc, possibly pricing-strategist.
**You get:** a diagnosis of where the funnel breaks, a kill/fix/scale decision against our break-even CPA, and the next two or three tests to run.

### Example 3: Shipping delays and an angry customer base

```text
@expert-panel-orchestrator One of our suppliers has missed its 3-day processing promise on 14 open orders, and two customers have opened chargebacks. What do we tell customers today, what do we owe them legally, and should we switch suppliers?
```

**Likely panel:** fulfillment-logistics-manager, customer-experience-lead, consumer-protection-attorney, payments-fraud-specialist, supplier-relations-manager.
**You get:** customer messages that meet the FTC Mail Order Rule, a chargeback response plan, and a supplier decision with a backup plan.

### Example 4: Letting the agents do more on their own

```text
@expert-panel-orchestrator We want the Order Monitoring agent to issue refunds under $25 without asking us, and the Listing Manager to publish products automatically when their POS score is above 80. Is that safe? What guardrails, tests and approval rules would we need?
```

**Likely panel:** ai-governance-advisor, ai-agent-systems-architect, security-engineer, qa-reliability-engineer, payments-fraud-specialist.
**You get:** a recommendation on which actions can move from "approve to act" to autonomous, the hooks and limits to put in place, the tests to run first, and the risks that remain.

## 4. Tips for better answers

- **Give the numbers you have:** costs, prices, order counts, ad metrics, dates. Experts calculate from them instead of assuming.
- **Say what decision you need:** "should we…", "which of…", "what's the plan for…".
- **Mention constraints:** budget, timeline, your state, platforms you already use.
- **Ask follow-ups in the same conversation:** for example *"Ask the pricing strategist and the attorney to resolve their disagreement about the compare-at price."*
- **Give experts your own documents:** put contracts, price lists, reports or decisions in the matching `knowledge/<agent-name>/` folder. The agent reads it before every answer.
- **Missing an expert?** Ask the meta agent: `@agent-skill-architect Add an Amazon marketplace expert to the team.`

The team is advisory: it recommends, and you decide. Legal, tax and safety answers are not a substitute for a licensed professional.
