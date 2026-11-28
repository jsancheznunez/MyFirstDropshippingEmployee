---
name: product-opportunity-scoring
description: Score dropshipping product candidates with the Product Opportunity Score (POS, 0–100) and the hard-fail filters from the knowledge base.
when_to_use: Use when deciding whether a product idea should be proposed, watch-listed or rejected, or when comparing candidate products.
metadata:
  roster_id: SK-03
  used_by:
  - product-sourcing-merchandiser
  - competitive-intelligence-analyst
---

# Product Opportunity Scoring (POS)

Source of truth: `docs/02-product-opportunities.md` §1–2 and `docs/agents/product-research-agent.md`.

## Hard fails (reject regardless of score)
- Regulated or blocklisted category: children's products (ages 12 and under), supplements, food, cosmetics with claims, vapes, weapons, lithium-heavy electronics, branded or trademarked goods, oversized furniture.
- No verified **U.S. ship-from** supplier.
- Recall found (CPSC / SaferProducts.gov).

## Selection criteria
Retail $25–$80 (sweet spot $30–$60); landed cost ≤ 40% of retail (≥ 2.5× markup); supplier processing ≤ 3 business days; under 5 lb; low fragility; 1–6 variants; demonstrable in under 5 seconds of video; not cheaper with Prime on Amazon.

## Scoring (each factor 0–5)
| Factor | Weight |
|---|---|
| Demand trend | 20% |
| Margin potential | 25% |
| Competition saturation (inverse) | 15% |
| Supplier reliability | 15% |
| Shipping speed & cost | 10% |
| Creative potential | 10% |
| Compliance risk (inverse) | 5% |

`POS = Σ(weight × score) × 20`. **≥ 70 propose**, 55–69 watchlist, < 55 reject.

## Output
Show the score breakdown with evidence and a source for every factor, plus the recommendation. Mark any factor scored without data as an assumption.
