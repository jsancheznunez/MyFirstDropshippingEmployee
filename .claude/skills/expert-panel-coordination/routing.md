# Expert Routing Table

Use this table to choose the panel. Agent names are the `subagent_type` values for the Agent tool.

## Business & Strategy

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `ecommerce-business-strategist` | Victoria | E-commerce Business Strategist (BIZ-01) | Store positioning and the curated general-store to niche-store path; Category focus and which opportunities to pursue or drop; Trade-offs between growth, margin, risk and Owner time; Go/no-go calls that span several domains |
| `market-research-analyst` | Noah | Market Research Analyst (BIZ-02) | Market size and growth, and how much to trust analyst reports; Demand and seasonality signals by category; Macro shifts: tariffs, the end of de minimis, delivery expectations, agentic commerce; Customer segments and what they need |
| `product-sourcing-merchandiser` | Camila | Product Sourcing & Merchandising Specialist (BIZ-03) | Product selection criteria and POS scoring; Category and collection curation; Validation steps: desk check, sample, soft launch, kill/keep; Screening out regulated or IP-risky products |
| `supplier-relations-manager` | Marcus | Supplier Relations & Procurement Manager (BIZ-04) | Choosing the supplier stack by phase (Collective, Spocket, TopDawg, Syncee, Inventory Source, direct); Supplier due diligence and SRS scoring; Backup suppliers and supplier switches; Negotiating terms and running supplier reviews |
| `competitive-intelligence-analyst` | Iris | Competitive Intelligence Analyst (BIZ-05) | Competitor stores, ads, prices and offers; Saturation and copycat alerts; Price ceilings and differentiation; Automation-tool competitors (AutoDS, DSers, supplier apps) |

## Technical

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `ai-agent-systems-architect` | Kai | AI Agent Systems Architect (TEC-01) | Orchestrator and subagent design, state machine, structured outputs; Hooks, permission modes and approval routing; Model routing and agent cost; How the five operational agents (doc 13) are built and evolve |
| `shopify-platform-architect` | Elena | Shopify Platform Architect (TEC-02) | Shopify plan choice, store setup and app stack; GraphQL Admin API, webhooks, fulfillment services and rate limits; Shopify MCP options (Dev MCP, Catalog/UCP, Customer Accounts); Theme, speed and checkout configuration |
| `integration-mcp-engineer` | Tom | Integration & MCP Engineer (TEC-03) | Designing the dropship-ops, supplier and research MCP servers; Typed tools with dry-run, idempotency and audit logging; Supplier API and feed integrations, inventory sync plumbing; Validating Shopify queries against the schema |
| `data-analytics-engineer` | Priyanka | Data & Analytics Engineer (TEC-04) | The shared database schema and decision log; KPI definitions, pipelines and dashboards; Importing ad, order and refund data for daily performance flags; Data quality and reconciliation |
| `security-engineer` | Viktor | Security Engineer (TEC-05) | Secrets handling and least-privilege API scopes; Prompt-injection defenses for agents reading external text; Customer data (PII) handling and audit logging; Reviewing third-party MCP servers and apps |
| `qa-reliability-engineer` | Grace | QA & Reliability Engineer (TEC-06) | End-to-end test plans in a Shopify development store; Idempotency, retries, locking, rollback and kill switch; Failure-scenario testing (stock-outs, throttling, webhook storms); Release readiness for each agent |

## Operations

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `fulfillment-logistics-manager` | Diego | Fulfillment & Logistics Operations Manager (OPS-01) | Order-to-delivery flow and SLAs; Truthful delivery promises built from observed data; Carrier and supplier shipping performance; Escalation of late or lost shipments |
| `inventory-catalog-specialist` | Lily | Inventory & Catalog Operations Specialist (OPS-02) | Stock buffers, sold-out thresholds and reconciliation; Cost-change handling and discontinued SKUs; Catalog accuracy between suppliers and Shopify; Preventing oversells |
| `customer-experience-lead` | Hannah | Customer Experience & Support Lead (OPS-03) | Support process, response times and macros; Customer message templates and tone; Returns and refund policy design; Review collection that complies with the FTC rule |
| `payments-fraud-specialist` | Sam | Payments, Fraud & Chargeback Specialist (OPS-04) | High-risk order screening and holds; Chargeback prevention and evidence packs; Shopify Payments rules, reserves and payout holds; Refund and dispute-rate monitoring |

## Finance

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `ecommerce-financial-analyst` | Oliver | E-commerce Financial Analyst (FIN-01) | Unit economics, CM1 and break-even CPA/ROAS; P&L scenarios, startup capital and runway; Daily cash-flow forecasting; Margin and MER targets |
| `pricing-strategist` | Sofia | Pricing Strategist (FIN-02) | Launch prices, charm pricing and bundles; Repricing rules after cost changes; Competitor price ceilings and differentiation; Discount and compare-at price compliance |
| `sales-tax-accounting-advisor` | Ruth | Sales Tax & Accounting Advisor (CPA) (FIN-03) | Economic nexus thresholds and registrations; Resale certificates in drop-ship transactions; Bookkeeping, deductible expenses and estimated taxes; Shopify Tax configuration and reports |

## Legal & Compliance

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `consumer-protection-attorney` | Julia | E-commerce & Consumer Protection Attorney (LEG-01) | FTC Mail Order Rule: shipping promises, delay notices, refunds; Advertising claims, reviews, endorsements and pricing displays; Store policies, privacy, accessibility and marketing consent; Platform terms (Shopify, marketplaces) and IP risk |
| `product-safety-compliance-specialist` | Femi | Product Safety & Regulatory Compliance Specialist (LEG-02) | CPSC children's-product rules and recall checks; California Prop 65 warnings; FDA, FCC, EPA and hazmat categories; Maintaining the product blocklist |
| `business-formation-insurance-advisor` | Walter | Business Formation & Insurance Advisor (LEG-03) | LLC formation, EIN and banking; Supplier and platform agreements; Product liability and general insurance; Contract terms that limit liability |

## Marketing & Growth

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `performance-marketing-specialist` | Jake | Performance Marketing Specialist (MKT-01) | Meta, Google and TikTok campaign structure; Product test budgets and kill/scale rules; Diagnosing CPA, CTR, CPM and ROAS problems; Benchmarks versus our break-even metrics |
| `creative-director-ugc` | Zoe | Creative Director & UGC Producer (MKT-02) | Hooks, angles and ad scripts; UGC creator briefs and usage rights; Creative testing and fatigue; Disclosure and testimonial compliance |
| `brand-strategist-copywriter` | Leo | Brand Strategist & Copywriter (MKT-03) | Brand voice and positioning messages; Product page copy grounded in supplier specs; Ad and email copy variants; Banned-claims checks |
| `email-sms-retention-marketer` | Maya | Email & SMS Retention Marketer (MKT-04) | Welcome, abandoned-checkout, post-purchase and win-back flows; List growth and consent (CAN-SPAM, TCPA); Repeat purchase and AOV through owned channels; Review-request flows |
| `seo-ai-discoverability-specialist` | Ravi | SEO & AI-Commerce Discoverability Specialist (MKT-05) | Product titles, metadata, alt text and collections; Google Merchant Center feed health; Structured data for AI shopping agents (Shopify Catalog/UCP); Content such as buying guides |
| `cro-ux-specialist` | Nina | Conversion Rate Optimization & UX Specialist (MKT-06) | Conversion funnel diagnosis; Offers, bundles, thresholds and upsells; Page speed, mobile UX, trust signals; Accessibility |

## Governance & Delivery

| Agent | Persona | Role | Consult for |
|---|---|---|---|
| `ai-governance-advisor` | Theo | AI Governance & Human-in-the-Loop Advisor (GOV-01) | Autonomy levels A/B/C/X and checkpoints CP1–CP8; Which agent actions need approval and why; Audit and explainability of agent decisions; Responsible-automation risks (errors, hallucinated claims, injection) |
| `enterprise-risk-manager` | Helen | Enterprise Risk Manager (GOV-02) | The risk register (R1–R18) and new risks; Early-warning indicators and contingency plans; Payment, platform and supplier concentration risk; Residual risk after mitigations |
| `program-manager` | Ben | Program Manager (GOV-03) | Roadmap phases, milestones and critical path; Open Owner decisions and the decision log; Status reporting and re-planning; Coordinating the build across experts |

## Quick routing by question type

| Question is about… | Start with | Usually add |
|---|---|---|
| Should we sell product X? | product-sourcing-merchandiser | supplier-relations-manager, pricing-strategist, product-safety-compliance-specialist, competitive-intelligence-analyst |
| Which supplier / platform? | supplier-relations-manager | fulfillment-logistics-manager, ecommerce-financial-analyst |
| Price, margin, profitability | ecommerce-financial-analyst | pricing-strategist, performance-marketing-specialist |
| Ads not working | performance-marketing-specialist | creative-director-ugc, cro-ux-specialist, ecommerce-financial-analyst |
| Store conversion / UX | cro-ux-specialist | brand-strategist-copywriter, shopify-platform-architect |
| Shipping delays, order problems | fulfillment-logistics-manager | customer-experience-lead, consumer-protection-attorney, payments-fraud-specialist |
| Legal / compliance | consumer-protection-attorney | product-safety-compliance-specialist, sales-tax-accounting-advisor, business-formation-insurance-advisor |
| Taxes, entity, insurance | sales-tax-accounting-advisor | business-formation-insurance-advisor |
| Building or changing the agent system | ai-agent-systems-architect | integration-mcp-engineer, security-engineer, qa-reliability-engineer, ai-governance-advisor |
| Shopify setup / API | shopify-platform-architect | integration-mcp-engineer, inventory-catalog-specialist |
| Risks, what could go wrong | enterprise-risk-manager | ai-governance-advisor + the domain owner |
| Plan, priorities, next steps | program-manager | ecommerce-business-strategist |
| Big-picture strategy | ecommerce-business-strategist | market-research-analyst, ecommerce-financial-analyst, enterprise-risk-manager |

## Standing panels (from docs/expert-roster.md)

- **Product launch review:** product-sourcing-merchandiser, supplier-relations-manager, pricing-strategist, product-safety-compliance-specialist, brand-strategist-copywriter
- **Agent build review:** ai-agent-systems-architect, integration-mcp-engineer, security-engineer, qa-reliability-engineer, ai-governance-advisor
- **Monthly business review:** ecommerce-business-strategist, ecommerce-financial-analyst, performance-marketing-specialist, fulfillment-logistics-manager, enterprise-risk-manager
- **Compliance review:** consumer-protection-attorney, product-safety-compliance-specialist, sales-tax-accounting-advisor, payments-fraud-specialist
