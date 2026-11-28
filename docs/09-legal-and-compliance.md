# 09 — Legal & Compliance (United States)

> **Not legal or tax advice.** This is a research summary to guide design decisions. Confirm with a licensed attorney and CPA in your state before launch. Rules below were checked against primary sources in November 2026.

## 1. Business formation

| Step | Notes |
|---|---|
| Entity | Single-member **LLC** recommended for liability separation (product liability claims are the main risk in dropshipping). Sole proprietorship possible for testing. |
| EIN | Free from the IRS; needed for bank account, Shopify Payments, supplier accounts. |
| Business bank account & card | Keep finances separate (protects LLC liability shield; simplifies bookkeeping). |
| Local licenses | Some cities/counties require a general business license or home-occupation permit. |
| Insurance | General + product liability (~$300–$800/yr typical for small online retail). Some U.S. suppliers require retailers to carry it. |
| Income taxes | Pass-through to owner; quarterly estimated taxes; track COGS, ad spend, software as expenses. |

## 2. Sales tax

- Since *South Dakota v. Wayfair* (2018), every state with a sales tax enforces **economic nexus** on remote sellers [S44].
- Most states: **$100,000 in sales** (some also 200 transactions) in the current or prior year; high outliers: **California, New York, Texas $500,000**; Alabama & Mississippi $250,000 [S44][S45]. Several states have dropped the 200-transaction test (e.g., Alaska as of Jan 1, 2025) [S44].
- You always have nexus in your **home state** (physical presence) → register there before the first sale.
- **Drop-ship specific:** the supplier sells to you (a wholesale/resale transaction). To avoid paying sales tax on the wholesale leg, suppliers usually require a **resale certificate**; rules for out-of-state retailers who are *not* registered in the ship-to state vary by state and are a known trap [S46]. Many supplier platforms simply charge the retailer tax if no certificate is on file.
- **Action:** register in home state; enable **Shopify Tax** to calculate and track per-state sales; the Order Monitoring Agent produces a monthly nexus report (sales & transaction counts per state vs. thresholds) and alerts at 70% of any threshold. Filing remains a human (or CPA/service) task.

## 3. FTC Mail, Internet, or Telephone Order Merchandise Rule (16 CFR Part 435)

Core rules [S16][S47][S48]:
- You must have a **reasonable basis** to expect to ship within the time you state — or within **30 days** if you state nothing.
- If you can't ship on time, you must **offer the customer the choice to consent to the delay or cancel for a prompt refund**, before the original deadline.
- Lacking records of systems that ensure on-time shipment creates a presumption of violation.
- "Ships in 48 hours" means *every* time, not most of the time.
- Refunds: within 7 working days (non-credit payments) or within one billing cycle (credit sales).

**Agent design consequences:** the storefront shipping promise must be derived from supplier data + observed performance; Order Monitoring Agent detects orders at risk of breaching the stated window and triggers the delay-option email (template pre-approved by a human) and/or cancel-and-refund approval.

## 4. Advertising, pricing & reviews

| Rule | Key requirement | Source |
|---|---|---|
| FTC Act §5 (deception) | Claims must be truthful and substantiated (e.g., "relieves back pain" needs evidence) | FTC |
| Consumer Reviews & Testimonials Rule (16 CFR 465), effective Oct 21, 2024 | Bans fake/AI-generated reviews, buying reviews conditioned on sentiment, undisclosed insider reviews, review suppression; **civil penalties** for knowing violations | [S49][S50] |
| Endorsement Guides (16 CFR 255) | Influencer/UGC creator material connections must be disclosed clearly (#ad) | [S50] |
| Deceptive pricing guides (16 CFR 233) | "Compare at"/"was" prices must be real former or prevailing prices | FTC |
| Made in USA Labeling Rule | Don't claim "Made in USA" unless all/virtually all made in U.S. — **"ships from the U.S." ≠ "Made in USA"** | FTC |
| CAN-SPAM | Commercial email: accurate headers, physical address, working unsubscribe honored within 10 business days | FTC |
| TCPA & state laws | SMS marketing needs prior express written consent; honor STOP | FCC |

**Agent consequences:** Listing Manager may not invent reviews, ratings, certifications or "was" prices; review imports must be from real verified buyers only; ad copy goes through a claims checklist and human approval.

## 5. Product safety & regulated categories

- **CPSC:** Children's products (for ages 12 and under) need a **Children's Product Certificate** based on third-party lab testing. Resellers aren't required to *issue* a CPC, but platforms/payment processors may demand one, and selling non-compliant products creates recall/liability exposure [S51][S52]. Our policy: **exclude children's products in Phase 1.**
- **Recalls:** check SaferProducts.gov / CPSC recalls for every product before listing; Product Research Agent does this automatically.
- **California Proposition 65:** products containing listed chemicals sold to CA consumers require a clear warning; online retailers can share responsibility. Require supplier Prop 65 status; display warnings where supplier indicates.
- **FDA-regulated** (food, supplements, cosmetics with claims, medical devices), **FCC** (radio/electronic devices), **EPA/FIFRA** (pesticides, "antimicrobial" claims), **lithium batteries** (DOT/hazmat shipping) — excluded or require human compliance review.

## 6. Privacy, accessibility & store policies

- **Privacy policy** required (Shopify generator as a base). State privacy laws (CCPA/CPRA and others) mainly apply above revenue/data-volume thresholds, but honoring opt-outs and disclosing pixels/tracking is best practice. Use Shopify's cookie-consent / customer-privacy settings.
- **Accessibility (ADA):** e-commerce sites face frequent ADA demand letters. Use an accessible theme, alt text on all images (Listing Manager generates it), sufficient contrast.
- **Return/refund policy:** clearly posted; some states require conspicuous disclosure if you do not offer refunds. Our policy: 30-day returns for defects/damage; clear rules for change-of-mind returns aligned with supplier RMA policy.
- **Contact information:** physical/business address and email on site (also expected by payment processors and Shopify).

## 7. Platform & payment rules

- **Shopify Acceptable Use Policy & Shopify Payments terms:** restricted items, excessive chargebacks or shipping delays can lead to payout holds or account termination.
- **Card network chargeback thresholds** (~1% of transactions) — keep < 0.5%.
- **Marketplace rules if expanding** (Amazon, Walmart, TikTok Shop): Amazon's dropshipping policy requires you to be the seller of record and remove third-party branding; buying from other retailers to ship to customers is prohibited. The INFORM Consumers Act requires *marketplaces* to verify high-volume third-party sellers — relevant if we expand to marketplaces.
- **Intellectual property:** no branded/trademarked goods without authorization; use only supplier-licensed images or our own; avoid copied creative.

## 8. Compliance checklist (pre-launch)

- [ ] LLC formed, EIN, bank account, bookkeeping set up
- [ ] Home-state sales tax permit; resale certificates provided to suppliers as required
- [ ] Shopify Tax enabled; nexus monitoring configured
- [ ] Policies published: shipping (truthful windows), returns, privacy, terms, contact
- [ ] Product insurance quoted/purchased
- [ ] Product category blocklist configured in agents (doc 02)
- [ ] Recall check + Prop 65 check integrated into product approval
- [ ] Review app set to verified buyers only; no imported reviews from unrelated listings
- [ ] Email/SMS consent flows compliant (CAN-SPAM, TCPA)
- [ ] Delay-notification and refund templates approved (FTC Mail Order Rule)

## Sources
See [sources.md](sources.md): S16, S44–S52.
