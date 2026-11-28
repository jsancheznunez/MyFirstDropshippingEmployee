# 03 — U.S. Supplier Research

> Prices observed in late 2026 and change often — the Supplier Research Agent must re-verify before any subscription decision. "U.S. supplier network" describes a platform, **not a guarantee for every SKU**: always check the ship-from warehouse per product [S21].

## 1. Supplier models

| Model | Examples | How it works | Fit for us |
|---|---|---|---|
| Supplier marketplace (app) | Spocket, Syncee, DropCommerce, TopDawg, Doba, Wholesale2B | One subscription gives a catalog of many vetted suppliers; app imports products and forwards orders | **Primary** — fastest start, built-in Shopify sync |
| Native Shopify network | Shopify Collective | Shopify-to-Shopify dropshipping between U.S. stores; inventory/pricing sync and automatic payouts | **Primary** — free, brand-name U.S. suppliers |
| Distributor + automation layer | Inventory Source (connects distributors like D&H, Essendant, CWR, HomeRoots, Doba, TopDawg) | Datafeed integration, inventory sync & order routing at scale | **Phase 2** when volume justifies $199+/mo |
| Retail arbitrage tools | AutoDS (Amazon, Walmart, Home Depot, Costway…) | Buys from retail sites on your behalf | **Avoid** as a core model: retailer ToS risk, retail-branded packaging, thin margins |
| Direct wholesale / brand dealer | Contact manufacturers / brands with dropship programs | Negotiate account, often via EDI/CSV/email | **Phase 3** for best margins on proven winners |

## 2. Supplier platform comparison

| Platform | U.S. claim | Published delivery | Entry paid price | Notes | Source |
|---|---|---|---|---|---|
| **Spocket** | Curated US & EU suppliers | Processing typically 1–3 business days; US→US ~4–7 business days | Starter $39.99/mo (25 products); Pro $59.99/mo or $24/mo annual (250 products); Empire $99.99/mo | Branded invoicing on higher plans; 7-day trial | [S22][S23][S9] |
| **Syncee** | Global marketplace with many US suppliers (8M+ products) | Varies by supplier | Marketplace plans ~$39.99–$299.99/mo; free plan for browsing; DataFeed Manager from $19/mo | DataFeed Manager can import *your own* supplier's CSV/XML feeds — useful in Phase 3 | [S24][S25] |
| **TopDawg** | 3,000+ verified U.S. suppliers, 500k+ products | 2–5 day U.S. shipping (one of few with a published number) | Start-Up $0; Business $34.99/mo (annual); Scale $69.99; Premier $139.99 | Direct Shopify integration, inventory sync | [S18][S19] |
| **Doba** | U.S. & global suppliers | "Fast USA local shipping" (no number) | Limited $28.67/mo (quarterly, 30 listings); Basic $57; Standard $142.67 | Listing-count limits | [S19] |
| **Wholesale2B** | "Major US-based suppliers" | Not published | $49.99/mo (2,500 items) | Multi-channel (Shopify, Amazon, eBay) | [S19] |
| **DropCommerce** | U.S. & Canadian suppliers | Varies | Free starter tier available | Brand-focused catalog | [S21][S19] |
| **Shopify Collective** | Shopify stores in the same country | Suppliers measured on dispatch within 96 h and delivery within 10 days | **Free** with eligible Shopify plans | Supplier sets price list; retailer keeps margin; automatic payouts after fulfillment | [S26][S27][S28] |
| **Inventory Source** | Distributor network (100+ integrated suppliers) | Not published | Automation Starter $199/mo; Full Automation from $299/mo (500 orders) | For volume; free supplier directory | [S29][S19] |
| **AutoDS** (tool) | 25+ suppliers incl. U.S. retailers | Depends on source | $26.90–$66.90/mo (import tiers); higher tiers with auto-orders | Use for its monitoring features only if needed | [S30] |

## 3. Recommended supplier stack

**Phase 1 (launch, 0–100 orders/mo):**
- **Shopify Collective** (free, U.S. Shopify brands, native sync) + **one paid marketplace**: **Spocket Pro (annual)** *or* **TopDawg Business** — pick after a 7-day trial comparison of catalog fit in our categories.
- Optionally Syncee free plan for browsing / research only.

**Phase 2 (100–1,000 orders/mo):** add a second marketplace for redundancy (every winning SKU should have a backup supplier), consider Inventory Source if multiple distributors are needed.

**Phase 3 (>1,000 orders/mo or proven winners):** negotiate direct dropship agreements with the manufacturer/distributor of top SKUs (better cost, exclusivity, custom packaging); manage via Syncee DataFeed Manager or a custom integration built by our agents.

## 4. Supplier Reliability Score (SRS) — used by the Supplier Research Agent

| Factor | Weight | How measured |
|---|---|---|
| Ship-from location verified U.S. (per SKU) | Hard requirement | Platform data + sample order tracking |
| Processing time (stated & observed) | 20% | Platform data, then our own order history |
| On-time shipment rate | 20% | Order Monitoring Agent data (target ≥ 95%) |
| Stock depth & sync frequency | 15% | Inventory feed refresh rate, stock-outs per month |
| Product quality (sample + return/defect rate) | 15% | Sample inspection, returns data (target defect < 2%) |
| Price competitiveness (landed cost vs. alternatives) | 10% | Cross-supplier comparison |
| Return/RMA policy clarity | 10% | Written policy reviewed |
| Communication responsiveness | 5% | Response time to inquiries (< 24 h) |
| Branded/blind shipping (no supplier invoices/prices in box) | 5% | Policy + sample |

`SRS ≥ 80` = approved; 65–79 = conditional (backup only); < 65 = reject. Re-score monthly using live data.

## 5. Supplier due-diligence checklist

- [ ] Business identity verified (website, address, years active, platform verification badge)
- [ ] Ship-from address in U.S. confirmed for each SKU
- [ ] Processing time and carrier(s) stated in writing
- [ ] Blind/unbranded shipping supported; no promotional inserts
- [ ] Return & defect policy (who pays return shipping; RMA steps; timeframes)
- [ ] Product compliance documents where relevant (e.g., Prop 65 status, safety testing, SDS for chemicals)
- [ ] Tracking numbers uploaded automatically within 24 h of shipment
- [ ] Sample order placed and evaluated (quality, packaging, delivery days)
- [ ] Backup supplier identified for every SKU we scale
- [ ] Tariff exposure understood (imported goods may get repriced)

## 6. Supplier risks

- **Stock-outs & sync lag** → overselling. Mitigation: inventory sync ≥ every few hours, safety buffer (list stock − N), automatic unpublish at threshold.
- **Silent price increases** (tariffs) → margin erosion. Mitigation: daily cost-change detection by Profit Margin Agent.
- **"U.S. supplier" that actually ships from abroad** → long delivery, FTC exposure. Mitigation: track first orders' origin scans.
- **Supplier disappears** → orders stranded. Mitigation: backup supplier, pay per order (no prepaid balances beyond need).

## Sources
See [sources.md](sources.md): S9, S18, S19, S21–S30.
