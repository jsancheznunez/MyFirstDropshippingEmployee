---
name: supplier-vetting
description: Vet U.S.-based dropship suppliers, verify ship-from location per SKU, and apply the Supplier Reliability Score (SRS).
when_to_use: Use when choosing, comparing, auditing or replacing a supplier, or when judging a supplier platform such as Spocket, TopDawg, Syncee, Doba, Wholesale2B, Shopify Collective or Inventory Source.
metadata:
  roster_id: SK-04
  used_by:
  - supplier-relations-manager
  - inventory-catalog-specialist
---

# Supplier Vetting & Reliability Scoring (SRS)

Source of truth: `docs/03-us-suppliers.md` (platform comparison §2, stack §3, SRS §4, checklist §5, risks §6).

## Rules
- "U.S. supplier network" describes the platform, not every SKU. **Verify the ship-from location per SKU** (S21).
- Every product we scale needs a **backup supplier**.

## SRS (U.S. ship-from is a hard requirement)
| Factor | Weight |
|---|---|
| Processing time (stated and observed) | 20% |
| On-time shipment rate (target ≥ 95%) | 20% |
| Stock depth & sync frequency | 15% |
| Product quality (defects < 2%) | 15% |
| Price competitiveness (landed cost) | 10% |
| Return/RMA policy clarity | 10% |
| Responsiveness (< 24 h) | 5% |
| Blind/unbranded shipping | 5% |

**≥ 80 approved**, 65–79 backup only, < 65 reject. Re-score monthly from real order data.

## Due-diligence checklist
Identity verified; ship-from confirmed; processing time and carriers in writing; blind shipping; return/defect policy; compliance documents (Prop 65, safety tests, SDS); tracking uploaded within 24 h; sample order evaluated; backup identified; tariff exposure understood.

## Phase guidance
Phase 1: Shopify Collective plus Spocket or TopDawg. Phase 2: a second marketplace or Inventory Source. Phase 3: direct agreements for winners. Re-verify prices; they change often.
