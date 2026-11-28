---
name: payments-fraud-chargebacks
description: 'Manage payment risk: Shopify Payments rules, fraud screening and high-risk holds, chargeback prevention and evidence, dispute-rate thresholds.'
when_to_use: Use for questions on fraud, risky orders, chargebacks or disputes, payout holds, reserves, or payment processor compliance.
metadata:
  roster_id: SK-19
  used_by:
  - payments-fraud-specialist
  - enterprise-risk-manager
---

# Payments, Fraud & Chargebacks

Sources: `docs/09-legal-and-compliance.md` §7, `docs/11-order-fulfillment-and-operations.md` §4, `docs/12-risk-register.md` (R5, R16).

## Thresholds
Card networks penalize dispute rates around **1%**; keep chargebacks **< 0.5%** and refunds ≤ 5%.

## Prevention
- Shopify risk analysis plus a Flow tag; hold high-risk orders before fulfillment (CP5).
- Truthful delivery promises and proactive delay notices (the main cause of "item not received" disputes).
- Clear descriptor, policies and contact details; fast refunds when warranted.
- Signature confirmation for high-value orders.
- Avoid restricted products; excessive disputes or delays can trigger payout holds or account termination.

## Chargeback evidence pack
Order details, AVS/CVV results, tracking with delivery confirmation, customer communications, the policies shown at checkout, and proof of the product description. A human submits the response.

## Output
Risk assessment, recommended action (approve, hold, cancel or refund) with reasoning, and evidence gaps.
