# Expert Roster: Advisory Agents for the MyFirstDropshippingEmployee Project

This roster lists the experts a consultant would want on call while building the business described in this knowledge base. Each role is meant to become an **advisory agent**: it gives expert advice to you, the consultant, and to the Owner. These advisors are separate from the five **operational agents** (Product Research, Supplier Research, Profit Margin, Listing Manager and Order Monitoring) in [13-agent-team-architecture.md](13-agent-team-architecture.md), which do the store's day-to-day work. The "Advises" column shows which operational agent each expert mainly guides, and which docs the role draws on.

**Totals:** 30 expert roles in 7 domains, sharing 33 skills.

_Doc numbers refer to files in this `docs/` folder (e.g., `07` = [07-profitability-and-unit-economics.md](07-profitability-and-unit-economics.md))._

## Contents

1. [Expert roles](#1-expert-roles)
2. [Skill catalog and which agents use each skill](#2-skill-catalog-and-which-agents-use-each-skill)
3. [Skills per agent](#3-skills-per-agent)
4. [Notes for turning roles into agents](#4-notes-for-turning-roles-into-agents)

## 1. Expert roles

### Business & Strategy

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| BIZ-01 | **E-commerce Business Strategist** | Sets the store's positioning, category focus and general-to-niche growth path, and arbitrates trade-offs between advisors. | Orchestrator · 01, 04 |
| BIZ-02 | **Market Research Analyst** | Sizes the market and tracks trends, demand signals and macro shifts such as tariffs and agentic commerce. | Product Research · 01 |
| BIZ-03 | **Product Sourcing & Merchandising Specialist** | Defines product selection criteria, scores candidates and curates coherent collections for the store. | Product Research · 02 |
| BIZ-04 | **Supplier Relations & Procurement Manager** | Finds, vets and negotiates with U.S. suppliers and keeps a backup supplier for every winning SKU. | Supplier Research · 03 |
| BIZ-05 | **Competitive Intelligence Analyst** | Monitors rival stores, ads, prices and saturation so we know when to differentiate or exit a product. | Product Research, Profit Margin · 04 |

### Technical

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| TEC-01 | **AI Agent Systems Architect** | Designs the Claude multi-agent system: orchestrator, subagents, hooks, model routing and state machine. | All agents · 06, 13 |
| TEC-02 | **Shopify Platform Architect** | Designs the store setup, app stack, APIs, webhooks and fulfillment-service configuration. | Listing Manager, Order Monitoring · 05 |
| TEC-03 | **Integration & MCP Engineer** | Builds the dropship-ops, supplier and research MCP servers with typed, least-privilege, dry-run tools. | All agents · 05, 06 |
| TEC-04 | **Data & Analytics Engineer** | Builds the shared database, decision log, KPI pipelines and dashboards that every agent reads and writes. | Orchestrator, Profit Margin · 13 |
| TEC-05 | **Security Engineer** | Protects credentials, customer data and agent tool access against leaks, misuse and prompt injection. | All agents · 06, 12 |
| TEC-06 | **QA & Reliability Engineer** | Tests every workflow in a development store and hardens retries, idempotency, rollback and the kill switch. | All agents · 13, 14 |

### Operations

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| OPS-01 | **Fulfillment & Logistics Operations Manager** | Owns the order-to-delivery flow, SLAs, carrier performance and truthful delivery promises. | Order Monitoring · 11 |
| OPS-02 | **Inventory & Catalog Operations Specialist** | Keeps stock, prices and listings in sync with suppliers so we never oversell. | Listing Manager, Order Monitoring · 11, 14 |
| OPS-03 | **Customer Experience & Support Lead** | Designs support processes, communication templates, returns policy and review collection. | Order Monitoring · 10, 11 |
| OPS-04 | **Payments, Fraud & Chargeback Specialist** | Minimizes fraud, payout holds and chargebacks, and prepares dispute evidence. | Order Monitoring · 09, 11 |

### Finance

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| FIN-01 | **E-commerce Financial Analyst** | Models unit economics, P&L, startup capital and cash flow, and sets margin and ROAS targets. | Profit Margin · 07, 08 |
| FIN-02 | **Pricing Strategist** | Sets launch prices, bundles and repricing rules that protect margin while staying competitive. | Profit Margin · 07 |
| FIN-03 | **Sales Tax & Accounting Advisor (CPA)** | Handles nexus tracking, registrations, resale certificates, bookkeeping and income tax planning. | Order Monitoring (reports) · 08, 09 |

### Legal & Compliance

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| LEG-01 | **E-commerce & Consumer Protection Attorney** | Keeps advertising, pricing, reviews, shipping promises, policies and marketing consent within the law. | Listing Manager, Order Monitoring · 09 |
| LEG-02 | **Product Safety & Regulatory Compliance Specialist** | Screens products for CPSC, recall, Prop 65 and other regulated-category risks and maintains the blocklist. | Product Research, Listing Manager · 02, 09 |
| LEG-03 | **Business Formation & Insurance Advisor** | Sets up the LLC, contracts with suppliers and platforms, and right-sizes product liability coverage. | Owner · 08, 09, 12 |

### Marketing & Growth

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| MKT-01 | **Performance Marketing Specialist** | Runs paid product tests and scales winners on Meta, Google and TikTok within budget and kill/scale rules. | Profit Margin (flags) · 10 |
| MKT-02 | **Creative Director & UGC Producer** | Produces hooks, angles, scripts and creator briefs, and runs the creative testing pipeline. | Product Research (angles) · 10 |
| MKT-03 | **Brand Strategist & Copywriter** | Defines the brand voice and writes spec-grounded product pages and ad copy with no unverifiable claims. | Listing Manager · 10 |
| MKT-04 | **Email & SMS Retention Marketer** | Builds lifecycle flows that lift repeat purchases and AOV while honoring consent rules. | Order Monitoring (post-purchase) · 10 |
| MKT-05 | **SEO & AI-Commerce Discoverability Specialist** | Makes products findable in search, Google Shopping and AI shopping assistants through clean, structured data. | Listing Manager · 01, 05, 10 |
| MKT-06 | **Conversion Rate Optimization & UX Specialist** | Raises conversion and AOV through offers, page speed, mobile UX, trust signals and accessibility. | Listing Manager · 07, 10 |

### Governance & Delivery

| ID | Expert role | One-line job description | Advises (agent · docs) |
|---|---|---|---|
| GOV-01 | **AI Governance & Human-in-the-Loop Advisor** | Decides what agents may do alone, what needs approval and what is prohibited, and audits agent decisions. | Orchestrator · 14 |
| GOV-02 | **Enterprise Risk Manager** | Owns the risk register, early-warning indicators and contingency plans across business and agent risks. | Orchestrator · 12 |
| GOV-03 | **Program Manager** | Runs the roadmap, sequences phases, tracks decisions and open questions, and keeps advisors aligned. | Owner · 15 |

## 2. Skill catalog and which agents use each skill

Many skills are shared, so build each one once (for example as a reusable skill file or tool bundle) and attach it to every agent that needs it.

| Skill ID | Skill | What it covers | Source docs | Used by | # agents |
|---|---|---|---|---|---|
| SK-01 | **Market & Trend Analysis** | Read market reports, Google Trends, seasonality and demand signals; separate durable trends from fads. | 01, 02 | BIZ-01 E-commerce Business Strategist, BIZ-02 Market Research Analyst, BIZ-03 Product Sourcing & Merchandising Specialist | 3 |
| SK-02 | **Competitive Intelligence** | Track competitor stores, ads (Meta Ad Library, TikTok Creative Center), prices, offers and saturation. | 02, 04 | BIZ-01 E-commerce Business Strategist, BIZ-02 Market Research Analyst, BIZ-03 Product Sourcing & Merchandising Specialist, BIZ-05 Competitive Intelligence Analyst, FIN-02 Pricing Strategist, MKT-01 Performance Marketing Specialist, MKT-02 Creative Director & UGC Producer | 7 |
| SK-03 | **Product Opportunity Scoring** | Apply the Product Opportunity Score (POS) and hard-fail filters to product candidates. | 02 | BIZ-03 Product Sourcing & Merchandising Specialist, BIZ-05 Competitive Intelligence Analyst | 2 |
| SK-04 | **Supplier Vetting & Reliability Scoring** | Verify U.S. ship-from per SKU, run due diligence and apply the Supplier Reliability Score (SRS). | 03 | BIZ-04 Supplier Relations & Procurement Manager, OPS-02 Inventory & Catalog Operations Specialist | 2 |
| SK-05 | **Unit Economics & Pricing** | Calculate landed cost, CM1, break-even CPA/ROAS and apply pricing rules and margin floors. | 07 | BIZ-01 E-commerce Business Strategist, BIZ-03 Product Sourcing & Merchandising Specialist, BIZ-04 Supplier Relations & Procurement Manager, FIN-01 E-commerce Financial Analyst, FIN-02 Pricing Strategist, MKT-01 Performance Marketing Specialist, MKT-06 Conversion Rate Optimization & UX Specialist | 7 |
| SK-06 | **Financial Modeling & Cash-Flow Forecasting** | Build P&L scenarios, startup budgets and daily cash forecasts (payouts vs. supplier and ad bills). | 07, 08 | TEC-04 Data & Analytics Engineer, FIN-01 E-commerce Financial Analyst, FIN-03 Sales Tax & Accounting Advisor (CPA) | 3 |
| SK-07 | **Shopify Admin & GraphQL Operations** | Work with products, variants, inventory, fulfillment orders, webhooks, rate limits and bulk operations. | 05 | TEC-02 Shopify Platform Architect, TEC-03 Integration & MCP Engineer, TEC-05 Security Engineer, TEC-06 QA & Reliability Engineer, OPS-02 Inventory & Catalog Operations Specialist, MKT-05 SEO & AI-Commerce Discoverability Specialist | 6 |
| SK-08 | **MCP Server Design & Integration** | Design typed, least-privilege MCP tools with dry-run modes for Shopify, suppliers and research data. | 05, 06 | TEC-01 AI Agent Systems Architect, TEC-02 Shopify Platform Architect, TEC-03 Integration & MCP Engineer, TEC-05 Security Engineer | 4 |
| SK-09 | **Claude Agent SDK Orchestration** | Define subagents, hooks, permission modes, structured outputs and model routing. | 06, 13 | TEC-01 AI Agent Systems Architect, TEC-03 Integration & MCP Engineer, GOV-01 AI Governance & Human-in-the-Loop Advisor | 3 |
| SK-10 | **Data Modeling & KPI Reporting** | Design the shared database, decision log and dashboards; define and compute KPIs. | 11, 13 | TEC-01 AI Agent Systems Architect, TEC-04 Data & Analytics Engineer, OPS-01 Fulfillment & Logistics Operations Manager, FIN-01 E-commerce Financial Analyst, MKT-06 Conversion Rate Optimization & UX Specialist, GOV-03 Program Manager | 6 |
| SK-11 | **Inventory Synchronization** | Set stock buffers, sold-out thresholds, reconciliation jobs and discontinuation handling. | 11, 14 | TEC-02 Shopify Platform Architect, TEC-03 Integration & MCP Engineer, TEC-06 QA & Reliability Engineer, OPS-02 Inventory & Catalog Operations Specialist | 4 |
| SK-12 | **Order Lifecycle & SLA Monitoring** | Track each order from payment to delivery against SLAs and raise exceptions early. | 11 | TEC-04 Data & Analytics Engineer, TEC-06 QA & Reliability Engineer, OPS-01 Fulfillment & Logistics Operations Manager, OPS-02 Inventory & Catalog Operations Specialist, OPS-04 Payments, Fraud & Chargeback Specialist | 5 |
| SK-13 | **Exceptions, Returns & Claims Handling** | Resolve stock-outs, delays, lost or damaged parcels, RMAs and reships under the playbook. | 11 | OPS-01 Fulfillment & Logistics Operations Manager, OPS-03 Customer Experience & Support Lead, OPS-04 Payments, Fraud & Chargeback Specialist | 3 |
| SK-14 | **Customer Communication** | Write and run approved templates for shipping updates, delay notices, refunds and support replies. | 10, 11 | OPS-03 Customer Experience & Support Lead, MKT-04 Email & SMS Retention Marketer | 2 |
| SK-15 | **Product Safety & Regulatory Screening** | Screen products for CPSC rules, recalls, Prop 65, FDA/FCC/hazmat categories and the blocklist. | 02, 09 | BIZ-03 Product Sourcing & Merchandising Specialist, LEG-02 Product Safety & Regulatory Compliance Specialist | 2 |
| SK-16 | **Consumer Protection Law** | Apply the FTC Mail Order Rule, the Reviews Rule, endorsements, pricing, Made in USA, CAN-SPAM and TCPA. | 09 | OPS-01 Fulfillment & Logistics Operations Manager, OPS-03 Customer Experience & Support Lead, OPS-04 Payments, Fraud & Chargeback Specialist, FIN-02 Pricing Strategist, LEG-01 E-commerce & Consumer Protection Attorney, LEG-02 Product Safety & Regulatory Compliance Specialist, MKT-02 Creative Director & UGC Producer, MKT-03 Brand Strategist & Copywriter, MKT-04 Email & SMS Retention Marketer, GOV-01 AI Governance & Human-in-the-Loop Advisor | 10 |
| SK-17 | **Sales Tax & Nexus Management** | Track economic nexus thresholds, registrations, resale certificates and drop-ship tax rules. | 09 | FIN-03 Sales Tax & Accounting Advisor (CPA) | 1 |
| SK-18 | **Business Formation, Contracts & Insurance** | Advise on the LLC, supplier agreements, terms and policies, and liability insurance. | 08, 09 | FIN-03 Sales Tax & Accounting Advisor (CPA), LEG-01 E-commerce & Consumer Protection Attorney, LEG-03 Business Formation & Insurance Advisor | 3 |
| SK-19 | **Payments, Fraud & Chargeback Management** | Manage risk holds, Shopify Payments rules, chargeback evidence and dispute thresholds. | 09, 11, 12 | OPS-04 Payments, Fraud & Chargeback Specialist, GOV-02 Enterprise Risk Manager | 2 |
| SK-20 | **Paid Media Management** | Plan, test and scale Meta, Google and TikTok campaigns with kill/scale rules and budget caps. | 10 | TEC-04 Data & Analytics Engineer, FIN-01 E-commerce Financial Analyst, MKT-01 Performance Marketing Specialist | 3 |
| SK-21 | **Ad Creative & UGC Production** | Develop hooks, angles, scripts and creator briefs; manage creative testing; enforce disclosure. | 10 | MKT-01 Performance Marketing Specialist, MKT-02 Creative Director & UGC Producer | 2 |
| SK-22 | **Copywriting & Brand Voice** | Write spec-grounded product pages, ad copy and brand messaging with no unverifiable claims. | 10, agents/listing-manager | LEG-01 E-commerce & Consumer Protection Attorney, MKT-02 Creative Director & UGC Producer, MKT-03 Brand Strategist & Copywriter, MKT-04 Email & SMS Retention Marketer, MKT-05 SEO & AI-Commerce Discoverability Specialist | 5 |
| SK-23 | **SEO & Structured Product Data** | Optimize titles, metadata, alt text, GTINs and feeds for Google Shopping and AI-shopping catalogs (UCP). | 01, 05, 10 | TEC-02 Shopify Platform Architect, MKT-03 Brand Strategist & Copywriter, MKT-05 SEO & AI-Commerce Discoverability Specialist, MKT-06 Conversion Rate Optimization & UX Specialist | 4 |
| SK-24 | **Email & SMS Lifecycle Automation** | Build welcome, abandoned-checkout, post-purchase, review-request and win-back flows. | 10 | OPS-03 Customer Experience & Support Lead, MKT-04 Email & SMS Retention Marketer | 2 |
| SK-25 | **Conversion Rate Optimization & UX** | Improve offers, AOV levers, page speed, mobile UX, trust signals and accessibility. | 07, 10 | TEC-02 Shopify Platform Architect, FIN-02 Pricing Strategist, MKT-03 Brand Strategist & Copywriter, MKT-06 Conversion Rate Optimization & UX Specialist | 4 |
| SK-26 | **Risk Assessment & Mitigation** | Maintain the risk register, score likelihood and impact, and plan mitigations. | 12 | BIZ-01 E-commerce Business Strategist, TEC-05 Security Engineer, LEG-01 E-commerce & Consumer Protection Attorney, LEG-03 Business Formation & Insurance Advisor, GOV-01 AI Governance & Human-in-the-Loop Advisor, GOV-02 Enterprise Risk Manager | 6 |
| SK-27 | **Security & Secrets Management** | Enforce least-privilege tokens, secret storage, prompt-injection defenses and audit logging. | 06, 12 | TEC-01 AI Agent Systems Architect, TEC-03 Integration & MCP Engineer, TEC-05 Security Engineer, GOV-01 AI Governance & Human-in-the-Loop Advisor | 4 |
| SK-28 | **Testing, QA & Reliability Engineering** | Test in a development store; enforce idempotency, retries, rollback and the kill switch. | 13, 14 | TEC-01 AI Agent Systems Architect, TEC-03 Integration & MCP Engineer, TEC-06 QA & Reliability Engineer | 3 |
| SK-29 | **Human-in-the-Loop Approval Design** | Define autonomy levels, approval checkpoints CP1–CP8, packets and safe defaults. | 14 | TEC-01 AI Agent Systems Architect, TEC-06 QA & Reliability Engineer, GOV-01 AI Governance & Human-in-the-Loop Advisor, GOV-02 Enterprise Risk Manager, GOV-03 Program Manager | 5 |
| SK-30 | **Research & Source Verification** | Find primary sources, cross-check third-party claims and cite evidence. | sources | BIZ-01 E-commerce Business Strategist, BIZ-02 Market Research Analyst, BIZ-03 Product Sourcing & Merchandising Specialist, BIZ-04 Supplier Relations & Procurement Manager, BIZ-05 Competitive Intelligence Analyst, LEG-02 Product Safety & Regulatory Compliance Specialist | 6 |
| SK-31 | **Project & Roadmap Management** | Plan phases and milestones, track dependencies and coordinate decisions. | 15 | GOV-03 Program Manager | 1 |
| SK-32 | **Logistics & Carrier Management** | Understand carriers, transit times, tracking events, shipping profiles and delivery promises. | 03, 11 | BIZ-04 Supplier Relations & Procurement Manager, OPS-01 Fulfillment & Logistics Operations Manager | 2 |
| SK-33 | **Negotiation & Vendor Relationship Management** | Negotiate costs, exclusivity, blind shipping and RMA terms; manage supplier performance reviews. | 03 | BIZ-04 Supplier Relations & Procurement Manager, LEG-03 Business Formation & Insurance Advisor | 2 |

### Most-shared skills (build these first)

- **SK-16 Consumer Protection Law**: used by 10 agents
- **SK-02 Competitive Intelligence**: used by 7 agents
- **SK-05 Unit Economics & Pricing**: used by 7 agents
- **SK-07 Shopify Admin & GraphQL Operations**: used by 6 agents
- **SK-10 Data Modeling & KPI Reporting**: used by 6 agents
- **SK-26 Risk Assessment & Mitigation**: used by 6 agents
- **SK-30 Research & Source Verification**: used by 6 agents
- **SK-12 Order Lifecycle & SLA Monitoring**: used by 5 agents

## 3. Skills per agent

| ID | Expert role | Skills |
|---|---|---|
| BIZ-01 | E-commerce Business Strategist | SK-01 Market & Trend Analysis, SK-02 Competitive Intelligence, SK-05 Unit Economics & Pricing, SK-26 Risk Assessment & Mitigation, SK-30 Research & Source Verification |
| BIZ-02 | Market Research Analyst | SK-01 Market & Trend Analysis, SK-02 Competitive Intelligence, SK-30 Research & Source Verification |
| BIZ-03 | Product Sourcing & Merchandising Specialist | SK-01 Market & Trend Analysis, SK-02 Competitive Intelligence, SK-03 Product Opportunity Scoring, SK-05 Unit Economics & Pricing, SK-15 Product Safety & Regulatory Screening, SK-30 Research & Source Verification |
| BIZ-04 | Supplier Relations & Procurement Manager | SK-04 Supplier Vetting & Reliability Scoring, SK-05 Unit Economics & Pricing, SK-30 Research & Source Verification, SK-32 Logistics & Carrier Management, SK-33 Negotiation & Vendor Relationship Management |
| BIZ-05 | Competitive Intelligence Analyst | SK-02 Competitive Intelligence, SK-03 Product Opportunity Scoring, SK-30 Research & Source Verification |
| TEC-01 | AI Agent Systems Architect | SK-08 MCP Server Design & Integration, SK-09 Claude Agent SDK Orchestration, SK-10 Data Modeling & KPI Reporting, SK-27 Security & Secrets Management, SK-28 Testing, QA & Reliability Engineering, SK-29 Human-in-the-Loop Approval Design |
| TEC-02 | Shopify Platform Architect | SK-07 Shopify Admin & GraphQL Operations, SK-08 MCP Server Design & Integration, SK-11 Inventory Synchronization, SK-23 SEO & Structured Product Data, SK-25 Conversion Rate Optimization & UX |
| TEC-03 | Integration & MCP Engineer | SK-07 Shopify Admin & GraphQL Operations, SK-08 MCP Server Design & Integration, SK-09 Claude Agent SDK Orchestration, SK-11 Inventory Synchronization, SK-27 Security & Secrets Management, SK-28 Testing, QA & Reliability Engineering |
| TEC-04 | Data & Analytics Engineer | SK-06 Financial Modeling & Cash-Flow Forecasting, SK-10 Data Modeling & KPI Reporting, SK-12 Order Lifecycle & SLA Monitoring, SK-20 Paid Media Management |
| TEC-05 | Security Engineer | SK-07 Shopify Admin & GraphQL Operations, SK-08 MCP Server Design & Integration, SK-26 Risk Assessment & Mitigation, SK-27 Security & Secrets Management |
| TEC-06 | QA & Reliability Engineer | SK-07 Shopify Admin & GraphQL Operations, SK-11 Inventory Synchronization, SK-12 Order Lifecycle & SLA Monitoring, SK-28 Testing, QA & Reliability Engineering, SK-29 Human-in-the-Loop Approval Design |
| OPS-01 | Fulfillment & Logistics Operations Manager | SK-12 Order Lifecycle & SLA Monitoring, SK-13 Exceptions, Returns & Claims Handling, SK-16 Consumer Protection Law, SK-32 Logistics & Carrier Management, SK-10 Data Modeling & KPI Reporting |
| OPS-02 | Inventory & Catalog Operations Specialist | SK-07 Shopify Admin & GraphQL Operations, SK-11 Inventory Synchronization, SK-12 Order Lifecycle & SLA Monitoring, SK-04 Supplier Vetting & Reliability Scoring |
| OPS-03 | Customer Experience & Support Lead | SK-13 Exceptions, Returns & Claims Handling, SK-14 Customer Communication, SK-16 Consumer Protection Law, SK-24 Email & SMS Lifecycle Automation |
| OPS-04 | Payments, Fraud & Chargeback Specialist | SK-12 Order Lifecycle & SLA Monitoring, SK-13 Exceptions, Returns & Claims Handling, SK-16 Consumer Protection Law, SK-19 Payments, Fraud & Chargeback Management |
| FIN-01 | E-commerce Financial Analyst | SK-05 Unit Economics & Pricing, SK-06 Financial Modeling & Cash-Flow Forecasting, SK-10 Data Modeling & KPI Reporting, SK-20 Paid Media Management |
| FIN-02 | Pricing Strategist | SK-02 Competitive Intelligence, SK-05 Unit Economics & Pricing, SK-16 Consumer Protection Law, SK-25 Conversion Rate Optimization & UX |
| FIN-03 | Sales Tax & Accounting Advisor (CPA) | SK-06 Financial Modeling & Cash-Flow Forecasting, SK-17 Sales Tax & Nexus Management, SK-18 Business Formation, Contracts & Insurance |
| LEG-01 | E-commerce & Consumer Protection Attorney | SK-16 Consumer Protection Law, SK-18 Business Formation, Contracts & Insurance, SK-22 Copywriting & Brand Voice, SK-26 Risk Assessment & Mitigation |
| LEG-02 | Product Safety & Regulatory Compliance Specialist | SK-15 Product Safety & Regulatory Screening, SK-16 Consumer Protection Law, SK-30 Research & Source Verification |
| LEG-03 | Business Formation & Insurance Advisor | SK-18 Business Formation, Contracts & Insurance, SK-26 Risk Assessment & Mitigation, SK-33 Negotiation & Vendor Relationship Management |
| MKT-01 | Performance Marketing Specialist | SK-02 Competitive Intelligence, SK-05 Unit Economics & Pricing, SK-20 Paid Media Management, SK-21 Ad Creative & UGC Production |
| MKT-02 | Creative Director & UGC Producer | SK-02 Competitive Intelligence, SK-16 Consumer Protection Law, SK-21 Ad Creative & UGC Production, SK-22 Copywriting & Brand Voice |
| MKT-03 | Brand Strategist & Copywriter | SK-16 Consumer Protection Law, SK-22 Copywriting & Brand Voice, SK-23 SEO & Structured Product Data, SK-25 Conversion Rate Optimization & UX |
| MKT-04 | Email & SMS Retention Marketer | SK-14 Customer Communication, SK-16 Consumer Protection Law, SK-22 Copywriting & Brand Voice, SK-24 Email & SMS Lifecycle Automation |
| MKT-05 | SEO & AI-Commerce Discoverability Specialist | SK-07 Shopify Admin & GraphQL Operations, SK-22 Copywriting & Brand Voice, SK-23 SEO & Structured Product Data |
| MKT-06 | Conversion Rate Optimization & UX Specialist | SK-05 Unit Economics & Pricing, SK-10 Data Modeling & KPI Reporting, SK-23 SEO & Structured Product Data, SK-25 Conversion Rate Optimization & UX |
| GOV-01 | AI Governance & Human-in-the-Loop Advisor | SK-09 Claude Agent SDK Orchestration, SK-16 Consumer Protection Law, SK-26 Risk Assessment & Mitigation, SK-27 Security & Secrets Management, SK-29 Human-in-the-Loop Approval Design |
| GOV-02 | Enterprise Risk Manager | SK-19 Payments, Fraud & Chargeback Management, SK-26 Risk Assessment & Mitigation, SK-29 Human-in-the-Loop Approval Design |
| GOV-03 | Program Manager | SK-10 Data Modeling & KPI Reporting, SK-29 Human-in-the-Loop Approval Design, SK-31 Project & Roadmap Management |

## 4. Notes for turning roles into agents

- **Advisory, not operational.** These agents give advice, reviews and recommendations. They should not get write access to Shopify, suppliers or ad accounts. Changes still go through the operational agents and approval checkpoints CP1–CP8 ([14](14-workflows-and-approval-checkpoints.md)).
- **Professional sign-off still matters.** The attorney (LEG-01, LEG-03), CPA (FIN-03) and safety specialist (LEG-02) agents can prepare issues and drafts, but a licensed human professional should confirm legal and tax decisions ([09](09-legal-and-compliance.md)).
- **Shared skills, one definition.** Keep each skill's instructions, thresholds and checklists in one place, and pull numbers such as POS/SRS weights, margin floors and kill/scale rules from the same `policies.yaml` the operational agents use, so advisors and operators never disagree on the rules.
- **Source discipline.** Every advisor that states a fact or figure should use SK-30 (Research & Source Verification) behavior: cite sources and re-check prices and benchmarks, which change often ([sources.md](sources.md)).
- **Suggested consulting panels:**
  - *Product launch review:* BIZ-03, BIZ-04, FIN-02, LEG-02, MKT-03
  - *Agent build review:* TEC-01, TEC-03, TEC-05, TEC-06, GOV-01
  - *Monthly business review:* BIZ-01, FIN-01, MKT-01, OPS-01, GOV-02
  - *Compliance review:* LEG-01, LEG-02, FIN-03, OPS-04
