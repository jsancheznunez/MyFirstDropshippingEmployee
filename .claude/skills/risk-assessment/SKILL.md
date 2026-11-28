---
name: risk-assessment
description: Identify, score (likelihood × impact) and mitigate business, operational, legal and AI-agent risks using the project risk register.
when_to_use: Use when evaluating a plan or decision for risks, updating the risk register, or designing contingency plans.
metadata:
  roster_id: SK-26
  used_by:
  - ecommerce-business-strategist
  - security-engineer
  - consumer-protection-attorney
  - business-formation-insurance-advisor
  - ai-governance-advisor
  - enterprise-risk-manager
---

# Risk Assessment & Mitigation

Source of truth: `docs/12-risk-register.md` (18 risks, R1–R18).

## Method
1. List risks as "event → consequence".
2. Score likelihood (1–5) × impact (1–5); ≥ 12 is high.
3. For each high risk, name the mitigation, an early-warning indicator, the owner and a contingency.
4. Re-score after mitigation (residual risk).

## Top risks today
- **R1** Ads unprofitable (16): kill rules, AOV bundles, organic testing.
- **R2** Oversell (12), **R3** shipping delays with FTC exposure (12): sync rules, SLAs, backup suppliers.
- **R7** Tariff price creep (12): daily cost monitoring.
- **R9** AI agent error (12): hooks, dry-run, approvals, audit log, kill switch.
- **R18** Low trust in a new general store (12).

## Output
A risk table (ID, risk, L, I, score, mitigation, indicator, owner) and the top 3 actions. When a new risk appears, propose adding it to the register.
