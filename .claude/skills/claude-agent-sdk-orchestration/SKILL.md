---
name: claude-agent-sdk-orchestration
description: 'Design Claude multi-agent systems: orchestrator and subagents, hooks, permission modes, structured outputs, model routing and state machines.'
when_to_use: Use when designing, reviewing or debugging the agent team, delegation patterns, hooks, permissions, model choice or agent costs.
metadata:
  roster_id: SK-09
  used_by:
  - ai-agent-systems-architect
  - integration-mcp-engineer
  - ai-governance-advisor
---

# Claude Agent SDK Orchestration

Sources: `docs/06-claude-ai-and-mcp-automation.md`, `docs/13-agent-team-architecture.md`, `docs/14-workflows-and-approval-checkpoints.md`; official docs at https://code.claude.com/docs/en/sub-agents and https://code.claude.com/docs/en/agent-sdk/permissions.

## Building blocks
- **Subagents:** their own system prompt, tool allow-list, model, permission mode and preloaded skills.
- **Hooks** (`PreToolUse`, `PostToolUse`): deterministic deny, ask or allow. A hook deny applies in every permission mode.
- **`canUseTool` / ask rules:** route approval-required tools to the Owner's approval queue.
- **MCP:** the agents' tools (see the mcp-server-design skill).

## Patterns
- **Rules in code, judgment in Claude.** Pure rules (stock < 5 → sold out) belong in code or Shopify Flow.
- Subagents return **JSON matching a schema**; the orchestrator validates, retries once, then escalates.
- One owner per entity state transition; locks per product or order; idempotent writes.
- Model routing: the most capable model (Opus) for the orchestrator and high-stakes decisions, Sonnet for routine work, Haiku for high-volume triage.
- Cost control: prompt caching, batch APIs for bulk rewrites, small models for simple tasks. Check current pricing before budgeting.
- Product state machine: `idea → candidate → supplier_matched → priced → draft_listed → approved → live → scaling | paused | killed`.
- A **kill switch** puts every agent into read-only mode.
