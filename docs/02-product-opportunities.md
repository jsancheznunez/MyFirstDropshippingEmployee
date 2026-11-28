# 02 — Product Opportunities

This document defines **what makes a good product** for a U.S.-supplier dropshipping store and gives the Product Research Agent a concrete scoring model.

## 1. Product selection criteria

| Criterion | Target | Why |
|---|---|---|
| Retail price | $25–$80 (sweet spot $30–$60) | High enough to absorb ad cost per purchase (~$35–$40 median on Meta [S14][S15]); low enough for impulse purchase |
| Landed cost (product + shipping) | ≤ 40% of retail price (≥ 2.5× markup) | Leaves room for ads, fees, returns (see doc 07) |
| Ships from | U.S. warehouse, verified per SKU | Delivery 2–7 business days [S8][S9] |
| Supplier processing time | ≤ 3 business days | FTC Mail Order Rule compliance & customer expectations [S16] |
| Weight / size | < 5 lb, not oversized | Keeps shipping cost predictable |
| Fragility | Low | Fewer damage claims |
| Variants | Few (1–6) | Simpler inventory sync, fewer mis-ships |
| "Wow" / demonstrability | Visible problem → solution in < 5 s of video | Short-form ad creative performance |
| Amazon price check | Not widely available cheaper on Amazon with Prime | Otherwise customers comparison-shop and leave |
| Regulatory risk | No children's products (≤12 yrs), no supplements/ingestibles, no cosmetics with claims, no electronics needing FCC certification you can't verify, no weapons, no medical claims | Avoid CPSC/FDA/FCC liability (doc 09) |
| Brand/IP | No trademarked or branded knock-offs | Avoid takedowns, chargebacks, payment-processor bans |
| Seasonality | Evergreen preferred; seasonal ok if planned | Stable cash flow |

## 2. Product Opportunity Score (POS) — used by the Product Research Agent

Each candidate is scored 0–5 on each factor and weighted:

| Factor | Weight | Data source |
|---|---|---|
| Demand trend (Google Trends 12-mo slope, TikTok/Meta Ad Library activity) | 20% | Google Trends, Meta Ad Library, TikTok Creative Center |
| Margin potential (retail ÷ landed cost) | 25% | Supplier catalog + competitor prices |
| Competition saturation (number of active advertisers / Shopify stores selling it) | 15% | Meta Ad Library, Shopify catalog search |
| Supplier reliability (see doc 03 score) | 15% | Supplier Research Agent |
| Shipping speed & cost | 10% | Supplier data |
| Creative potential (demo-ability, UGC fit) | 10% | Agent judgment + existing ads |
| Compliance risk (inverse) | 5% | Category rules (doc 09) |

`POS = Σ(weight × score) × 20` → 0–100. **≥ 70 = propose for approval**, 55–69 = watchlist, < 55 = reject. Any hard-fail criterion (regulated category, IP risk, non-U.S. stock) rejects regardless of score.

## 3. Category opportunities (general store, U.S. suppliers)

These categories are well-stocked across U.S. supplier networks (Spocket, Syncee, TopDawg, Doba, Wholesale2B, Shopify Collective) [S17][S18][S19] and fit the criteria above. Conversion benchmarks: Littledata reports Shopify medians of 2.5% Beauty & Skincare, 2.4% Health, 1.0% Home & Furniture (Oct 2026) [S20] — useful to set category-specific expectations.

| Category | Example product types | Notes |
|---|---|---|
| Home & kitchen organization | Drawer organizers, under-sink racks, spice systems, vacuum-seal storage | Evergreen, demonstrable, low regulatory risk. Low CVR for *furniture* — stay with small items |
| Pet supplies | Grooming tools, slow feeders, car seat covers, washable beds, lick mats | Passionate buyers, repeat purchase; avoid pet food/supplements |
| Outdoor, garden & patio | Solar lights, hose organizers, garden kneelers, camping gadgets | Seasonal peaks spring/summer |
| Fitness & recovery (non-medical) | Resistance bands, massage balls, foam rollers, yoga accessories | Avoid medical/therapeutic claims |
| Car accessories | Seat-gap fillers, trunk organizers, phone mounts | Good impulse items |
| Personal care tools (non-ingestible) | Hair tools, shower filters, manicure kits | Avoid cosmetics with claims; check Prop 65 |
| Office / desk setup | Monitor risers, cable management, ergonomic cushions | Strong for remote workers, gift-season |
| Gifts & seasonal décor | Q4 décor, personalized-feel gifts | Plan inventory risk around peaks |

**Categories to avoid initially:** children's toys & baby products (CPSC certification), supplements/food/cosmetics (FDA), vapes, weapons/knives, lithium-battery-heavy electronics (shipping & FCC), branded goods, apparel with complex sizing (high returns), furniture (oversized freight, damage).

## 4. Validation process before scaling

1. **Desk validation (agent):** POS ≥ 70, price check vs. Amazon/Walmart, supplier stock ≥ 50 units, sample review.
2. **Sample order (human-approved, ~$20–$60):** verify quality, packaging (no supplier invoice/branding issues), real delivery time.
3. **Soft launch:** listing live, organic posts + small paid test ($20–$50/day for 3–5 days per product, or $150–$300 per product test budget).
4. **Kill/keep rule:** keep if CPA ≤ break-even CPA (doc 07) after ≥ 1,000 impressions / ≥ 50 link clicks; otherwise kill and log learnings.

## 5. Signals the Product Research Agent should monitor

- Google Trends rising queries in our categories
- Meta Ad Library: ads running > 30 days with multiple creatives (indicates profitability)
- TikTok Creative Center top products/hashtags
- Amazon Best Sellers / Movers & Shakers in matching categories
- Supplier marketplaces' "trending" / "best-selling" lists
- Shopify Global Catalog search (via Shop/Catalog MCP) to estimate how many Shopify merchants sell an item [S11]
- Seasonality calendar (Q4 gifting, back-to-school, spring garden, summer outdoor)

## Sources
See [sources.md](sources.md): S8, S9, S11, S14–S20.
