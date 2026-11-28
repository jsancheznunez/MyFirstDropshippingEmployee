---
name: approval-design
description: Define what agents may do alone, what needs Owner approval and what is prohibited, using autonomy levels A/B/C/X and checkpoints CP1–CP8.
when_to_use: Use when deciding whether an action needs human approval, designing approval packets, or reviewing agent autonomy and governance.
metadata:
  roster_id: SK-29
  used_by:
  - ai-agent-systems-architect
  - qa-reliability-engineer
  - ai-governance-advisor
  - enterprise-risk-manager
  - program-manager
---

# Human-in-the-Loop Approval Design

Source of truth: `docs/14-workflows-and-approval-checkpoints.md`.

## Autonomy levels
- **A (autonomous):** research, scoring, drafting, tagging, approved-template emails, inventory sync within rules, unpublishing a sold-out item, price changes ≤ ±10% above floor.
- **B (approve to act):** publish, supplier choice or switch, sample spend, price change > ±10%, refunds/cancellations above the limit, chargeback responses, any new spend, large bulk edits.
- **C (human only):** legal and tax filings, contracts, subscriptions, ad budget changes (Phase 1), policy and security settings.
- **X (prohibited, enforced by hooks):** deleting products or orders, pricing below floor, blocklisted categories, fake reviews or compare-at prices, leaking secrets or PII.

## Checkpoints
CP1 product shortlist · CP2 supplier and sample spend · CP3 launch price · CP4 publish listing · CP5 refund/cancel/reship/chargeback/high-risk release · CP6 supplier switch · CP7 price change > ±10% and scale/kill · CP8 bulk operations and policy changes.

## Design rules
An approval packet contains a summary, data, recommendation, cost impact and preview, with Approve / Reject / Modify actions. Timeout means **no action** plus a reminder. Every decision is logged. Classify by reversibility, money and customer visibility: when in doubt, choose the stricter level.
