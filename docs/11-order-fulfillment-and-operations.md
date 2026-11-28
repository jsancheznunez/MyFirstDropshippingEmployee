# 11 — Order Fulfillment & Operations

## 1. End-to-end order flow

```
Customer pays on Shopify
   │  (webhook orders/create, orders/paid)
   ▼
Fraud/risk check (Shopify risk analysis + Flow tag) ──► High risk → HOLD → human review
   │ low/medium risk
   ▼
Supplier app receives fulfillment order
   │  (Spocket/TopDawg/Collective: auto or 1-click order to supplier; retailer pays supplier cost)
   ▼
Supplier processes (1–3 business days) & ships from U.S. warehouse
   │  tracking number pushed back to Shopify (fulfillmentCreate)
   ▼
Shopify sends shipping confirmation to customer
   ▼
Carrier delivery (2–5 business days)  ──► exceptions (stuck, lost, returned to sender)
   ▼
Delivered → review request → post-purchase flows
```

## 2. Service levels (SLAs) the Order Monitoring Agent enforces

| Stage | SLA | Alert when |
|---|---|---|
| Order → submitted to supplier | ≤ 2 h (auto) / same business day (manual) | Not submitted after 4 h |
| Supplier payment | Immediately on submission | Payment failure |
| Supplier processing → tracking uploaded | ≤ stated processing time (target ≤ 3 business days) | No tracking at SLA + 1 business day |
| First carrier scan after label | ≤ 2 days | "Label created" only for > 2 days |
| Delivery | ≤ stated delivery window | Past window or no scan for 4 days |
| Customer inquiry first response | ≤ 24 h | Unanswered > 24 h |
| Refund after approval | ≤ 2 business days (well within FTC limits) | Pending > 2 days |

## 3. Inventory synchronization

- Supplier apps sync stock to Shopify; frequency differs by platform (verify per supplier).
- Rules (deterministic code / Flow, monitored by agent):
  - Listed stock = supplier stock − safety buffer (e.g., 3 units or 10%).
  - Supplier stock ≤ threshold (e.g., 5) → set Shopify inventory to 0 ("sold out"), notify.
  - Supplier SKU discontinued → unpublish product, propose backup supplier (Supplier Research Agent).
  - Cost change detected → Profit Margin Agent re-prices or flags.
- Daily reconciliation job: compare Shopify inventory vs. supplier feed for all active SKUs; mismatches logged.

## 4. Exceptions playbook

| Exception | Automated action | Human approval needed? |
|---|---|---|
| Supplier out of stock after order | Check backup supplier; if same/lower landed cost & same delivery → draft re-route | Yes, if cost ↑ or delivery changes |
| Shipment delay beyond promise | Send FTC delay-option email (consent or cancel/refund) | Template pre-approved; refund requires approval above $X |
| Lost / stuck package | Open supplier/carrier claim; offer reship or refund | Yes |
| Damaged/defective item | Request photo; apply supplier RMA; reship or refund | Yes (auto-approve under $X with photo proof, configurable) |
| Wrong address (customer error) | Contact customer; carrier intercept if possible | Yes |
| Chargeback | Gather evidence (tracking, delivery confirmation, communications) and draft response | Yes — human submits |
| High-risk order | Hold fulfillment | Yes — approve/cancel |
| Customer cancellation before shipment | Cancel with supplier if possible; refund | Auto if not yet submitted; else approval |

## 5. Returns

- Policy aligned with suppliers' RMA terms (who pays return shipping, return address — usually the supplier's U.S. warehouse).
- For low-cost items, "refund without return" is often cheaper than return shipping — Margin Agent recommends based on cost.
- Track return reasons per product/supplier → quality signal into Supplier Reliability Score.

## 6. Customer communication

- Order status page with tracking; proactive shipping emails reduce WISMO tickets.
- Never disclose the supplier relationship confusingly; packaging should be neutral/blind.
- All templates (delay, refund, out-of-stock, review request) are written once, approved by the owner and versioned in the repo.

## 7. Operational KPIs (dashboard)

| KPI | Target |
|---|---|
| Orders submitted to supplier within SLA | ≥ 99% |
| On-time tracking upload | ≥ 95% |
| Average order-to-delivery time | ≤ 7 business days |
| Late deliveries | ≤ 5% |
| Refund rate | ≤ 5% |
| Chargeback rate | < 0.5% |
| WISMO tickets / orders | ≤ 10% |
| Inventory sync mismatches | 0 oversells |
