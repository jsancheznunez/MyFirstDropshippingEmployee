# 14 — Workflows & Approval Checkpoints

How the Orchestrator coordinates the five agents end-to-end, and exactly where the human Owner must approve.

## 1. Autonomy levels

| Level | Meaning | Examples |
|---|---|---|
| **A — Autonomous** | Agent acts, logs, reports in digest | Research, scoring, drafting listings, tagging orders, tracking emails (approved templates), inventory sync within rules, unpublishing a sold-out product, price changes ≤ ±10% above floor |
| **B — Approve-to-act** | Agent prepares a packet; acts only after Owner approves | Publishing products, supplier selection/switch, sample orders, price changes > ±10%, refunds/cancellations above limit, chargeback responses, any new spend, bulk edits over limit |
| **C — Human-only** | Agents may draft/recommend; human performs | Legal/tax filings, signing supplier agreements, subscription purchases, ad budget changes (Phase 1), policy changes, account/security settings |
| **X — Prohibited** | Blocked by hooks | Deleting products/orders, price below floor, publishing blocklisted categories, fake reviews/compare-at prices, sharing secrets/PII externally |

## 2. Checkpoint catalogue

| ID | Checkpoint | Requested by | Packet contents | Default SLA for Owner |
|---|---|---|---|---|
| CP1 | Product shortlist | Product Research | Dossiers, POS scores, evidence links, compliance notes | 24 h |
| CP2 | Supplier choice + sample order spend | Supplier Research | Supplier comparison, SRS, landed cost, sample cost | 24 h |
| CP3 | Launch price | Profit Margin | Unit economics, break-even CPA/ROAS, competitor range | bundled with CP4 |
| CP4 | Publish listing | Listing Manager | Preview link, content, images, price, shipping promise, compliance lint result | 24 h |
| CP5 | Refund / cancel / reship / chargeback / high-risk release | Order Monitoring | Order timeline, evidence, cost, recommended action | 4 h (customer-facing) |
| CP6 | Supplier switch on live product | Supplier Research | Old vs. new supplier, cost & delivery impact | 24 h |
| CP7 | Price change > ±10%, scale/kill decisions | Profit Margin | Before/after economics, performance data | 24 h |
| CP8 | Bulk operations / policy changes | Any | Diff, count, rollback plan | 24 h |

Approvals are delivered via Slack/email/dashboard with **Approve / Reject / Modify** actions; every decision is recorded in the `approvals` table. If an approval times out, the default is **no action** (safe default), plus a reminder.

## 3. Workflow A — Product discovery → live listing

```
[Scheduler daily] → Orchestrator
  1. Product Research: find & score candidates (POS)            (A)
  2. ► CP1 Owner approves shortlist                               (B)
  3. Supplier Research: match U.S. suppliers, SRS, backup         (A)
  4. Profit Margin: landed cost → price, bundle, break-even       (A)
  5. ► CP2 Owner approves supplier + sample order spend           (B)
  6. Sample ordered (human or agent after approval) → evaluated   (C/B)
  7. Listing Manager: import via supplier app as DRAFT, write
     content, SEO, alt text, compliance lint, preview             (A)
  8. ► CP3+CP4 Owner approves price & publishes listing           (B)
  9. Listing Manager publishes, verifies page, adds collections   (A)
 10. Profit Margin: sets test kill/scale thresholds; tracks       (A)
```

## 4. Workflow B — Inventory & price synchronization

```
[Supplier feed / webhook / hourly job]
  1. Detect stock change → apply buffer → set Shopify inventory   (A)
  2. Stock ≤ threshold or discontinued → set 0 / unpublish        (A)
       └► Supplier Research proposes backup → CP6 if switch       (B)
  3. Detect cost/shipping change → Profit Margin recalculates
       ├ change ≤ ±10% & above floor → auto-update price          (A)
       └ else → CP7                                               (B)
  4. Daily reconciliation report (mismatches → exceptions)        (A)
```

## 5. Workflow C — Order processing & fulfillment

```
[orders/paid webhook]
  1. Order Monitoring: risk check → high risk → hold → CP5        (A/B)
  2. Supplier app auto-submits order (or agent submits within
     funding rules) → record submitted timestamp                  (A)
  3. Monitor supplier acceptance & tracking upload (SLA)          (A)
  4. Tracking received → Shopify fulfillment created → customer
     shipping email (Shopify notification)                        (A)
  5. Carrier monitoring → delivered → review-request flow         (A)
  6. Exceptions:
       delay → FTC delay-option email (approved template)         (A)
       lost/damaged/refund/cancel/chargeback → CP5                (B)
```

## 6. Workflow D — Performance review loop

```
[Daily 08:00] Profit Margin imports ads + orders + refunds
  → per-product flags (kill / refresh / keep / propose scale)      (A)
  → scale or kill affecting spend → CP7 (Owner adjusts ads, C)
[Weekly Monday] Orchestrator weekly review:
  top/bottom products, supplier scorecards, margin trends,
  recommendations for next week's research focus                   (A)
[Monthly] Nexus report, SLA/FTC evidence report, P&L               (A) → Owner/CPA (C)
```

## 7. Orchestrator coordination rules

1. **One owner per entity state transition** (e.g., only Listing Manager moves `priced → draft_listed`).
2. Agents communicate through the database + orchestrator messages (structured JSON), not free-form chat.
3. Orchestrator validates every subagent output against its JSON schema; invalid → retry once → escalate.
4. Concurrency: lock per product/order to avoid two agents editing the same entity.
5. Idempotency: every write tool call carries an idempotency key (webhook retries won't duplicate actions).
6. Failure handling: API errors → exponential backoff; repeated failure → exception + Owner alert; never silently drop an order.
7. **Kill switch:** a single flag in `policies.yaml` (or dashboard) puts all agents into read-only mode.

## 8. Example approval packet (CP4)

```
🟢 Approve listing: "Pet Hair Remover Roller – Reusable, No Refills"
Supplier: TopDawg vendor #1234 (ships from OH) · SRS 86 · backup: Spocket vendor (SRS 81)
Landed cost: $9.80 · Price: $29.99 · Bundle 2 for $50.98
CM1: $16.82 (56.1%) · Break-even CPA $16.82 · Break-even ROAS 1.78
Shipping promise: "Arrives in 3–7 business days"
Compliance lint: ✅ no banned claims · ✅ no recall · ✅ not a children's product
Preview: <draft preview link>
[Approve] [Reject] [Modify price] [Ask question]
```
