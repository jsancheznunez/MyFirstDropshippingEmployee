---
name: testing-reliability
description: 'Test agent workflows in a Shopify development store and harden reliability: idempotency, retries and backoff, rollback, monitoring and the kill switch.'
when_to_use: Use when planning tests, reviewing reliability, validating a workflow end to end, or investigating failures and duplicate actions.
metadata:
  roster_id: SK-28
  used_by:
  - ai-agent-systems-architect
  - integration-mcp-engineer
  - qa-reliability-engineer
---

# Testing, QA & Reliability

Sources: `docs/13-agent-team-architecture.md` §5, `docs/14-workflows-and-approval-checkpoints.md` §7, `docs/15-implementation-roadmap.md` (Phase 2).

## Test strategy
- **Development store first** (bogus-gateway orders) for every workflow: discovery → listing, inventory sync, order → fulfillment → exceptions.
- Unit-test deterministic code (unit-economics calculator, sync rules, hooks).
- Contract-test agent outputs against their JSON schemas.
- Scenario tests: stock-out mid-order, supplier cost spike, webhook retry storm, API throttling, approval timeout, malformed supplier data, prompt-injection text in a product description.

## Reliability rules
Idempotency keys on every write; exponential backoff on API errors; a lock per product or order; versioned content with rollback; bulk-change limits; **safe default = no action** on approval timeout; a kill switch to read-only; alert, never silently drop an order.

## Output
Test plan or results: scenario, expected, actual, pass/fail, fix.
