---
name: exceptions-returns-claims
description: Resolve order exceptions (stock-outs, delays, lost or damaged parcels, wrong addresses, cancellations) and returns/RMAs using the store playbook.
when_to_use: Use when an order goes wrong, when designing the returns policy, or when deciding between reship, refund and return.
metadata:
  roster_id: SK-13
  used_by:
  - fulfillment-logistics-manager
  - customer-experience-lead
  - payments-fraud-specialist
---

# Exceptions, Returns & Claims

Source of truth: `docs/11-order-fulfillment-and-operations.md` §4–5.

## Playbook
| Exception | Action | Approval |
|---|---|---|
| Out of stock after order | Re-route to the backup supplier if cost and delivery are equal or better | If cost rises or delivery changes |
| Delay beyond promise | FTC delay-option notice (consent or cancel and refund) | Template pre-approved |
| Lost or stuck parcel | Supplier/carrier claim; offer reship or refund | Yes (CP5) |
| Damaged or defective | Request a photo, apply the supplier RMA, reship or refund | Auto under the $ limit with photo proof |
| Wrong address | Contact the customer; carrier intercept | Yes |
| Cancel before shipment | Cancel with supplier, then refund | Auto if not yet submitted |
| Chargeback | Build an evidence pack | Human submits |

## Returns
- Align the policy with supplier RMA terms (who pays return shipping; usually returns go to the supplier's U.S. warehouse). Default: 30 days for defects and damage.
- For low-cost items, **refund without return** is often cheaper; compare costs.
- Log return reasons per product and supplier; they feed the SRS quality score.

## Rules
Always record evidence and cost impact. Refund promptly (FTC limits: 7 working days, or one billing cycle for credit sales).
