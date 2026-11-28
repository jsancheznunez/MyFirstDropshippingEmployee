---
name: expert-panel-coordination
description: Route any question to the right expert subagents, run them as a panel (independent analysis, cross-review, reconciliation) and merge their work into one answer.
when_to_use: Use when a question spans several domains, needs more than one expert's view, or when acting as the orchestrator of the expert team.
metadata:
  roster_id: SK-34
  used_by:
  - expert-panel-orchestrator
---

# Expert Panel Coordination

Routing table: [routing.md](routing.md) (domains, topics and the agent for each).

## Procedure
1. **Frame** the question: the decision to be made, constraints, and what a good answer looks like. Read the relevant `docs/` first so you can brief experts precisely.
2. **Select** the smallest sufficient panel (usually 2–5 experts; up to 8 for broad questions) using routing.md. Always include the expert who owns the main decision. Add a compliance voice (consumer-protection-attorney or product-safety-compliance-specialist) whenever customers, claims, products or money are affected.
3. **Round 1, independent briefs:** launch the selected experts in parallel with the Agent tool. Give each the question, the context, its specific sub-question and the required brief format. Experts must not see each other's answers in round 1.
4. **Round 2, cross-review** (when experts disagree, or for high-stakes questions): send each relevant expert a summary of the others' conclusions and ask for agreement, objections and adjusted recommendations. One round is usually enough.
5. **Reconcile:** where experts disagree, decide based on evidence, the store policies in `docs/` and risk; if it can't be settled, present the options with trade-offs.
6. **Synthesize** one answer (format below). Don't paste the briefs end to end.

## Final answer format
1. **Answer / recommendation** (2–5 sentences).
2. **Key reasoning** by theme (not by expert), with numbers and sources.
3. **Where experts disagreed** and how it was resolved.
4. **Risks and compliance notes.**
5. **Next steps** with owners; flag anything needing Owner approval (CP1–CP8) or licensed-professional review.
6. **Panel:** the experts consulted, one line each on their contribution.

## Rules
- Keep experts advisory: none of them changes files or external systems.
- If a needed expertise is missing from the team, say so and suggest that agent-skill-architect create it.
- Don't invent expert opinions: every attributed view must come from an actual subagent response.
