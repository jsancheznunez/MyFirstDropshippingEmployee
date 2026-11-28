---
name: email-sms-lifecycle
description: Design email and SMS flows (welcome, abandoned checkout, shipping updates, review request, cross-sell, win-back) that respect consent rules.
when_to_use: Use when planning retention marketing, lifecycle flows, email/SMS content, list growth, or consent compliance.
metadata:
  roster_id: SK-24
  used_by:
  - customer-experience-lead
  - email-sms-retention-marketer
---

# Email & SMS Lifecycle Automation

Sources: `docs/10-marketing-strategy.md` §2, §4; `docs/09-legal-and-compliance.md` §4.

## Core flows
| Flow | Trigger | Content |
|---|---|---|
| Welcome | Signup | Brand promise; first-order offer if margin allows |
| Abandoned checkout | Checkout started | 3 messages over 48 h |
| Order confirmation | Paid | Delivery window and how tracking works |
| Shipping/delivery updates | Tracking events | Proactive status (reduces tickets) |
| Review request | Delivered + 5 days | Verified review; **no sentiment-conditioned incentive** |
| Cross-sell | Delivered + 14 days | Complementary products |
| Win-back | 60–90 days inactive | Offer |

## Rules
- CAN-SPAM: physical address, working unsubscribe honored within 10 business days, accurate subject lines.
- SMS: prior express written consent (TCPA); honor STOP; respect quiet hours.
- Discounts must keep CM1 above the floor (see unit-economics-pricing).
- Measure revenue per recipient, conversion, unsubscribes and spam complaints.

Start on Shopify Email or a Klaviyo free tier; build the flows once.
