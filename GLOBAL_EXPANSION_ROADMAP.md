# FinanceCalc Global Expansion Roadmap

**Version:** 1.0  \
**Date:** 2026-07-25  \
**Owner:** FinanceCalc Founding Team  \
**Document Type:** Master Business + Technical Strategy  \
**Scope:** Product, engineering, compliance, GTM, monetization, and investor narrative for scaling from India-first MVP to a top-10 global fintech platform.

---

## 1) Executive Summary

### 1.1 What is FinanceCalc
FinanceCalc is an AI-assisted financial planning platform combining deterministic calculators, scenario intelligence, and user dashboards. It currently delivers personal finance calculations through a Next.js frontend and FastAPI backend with Firebase-backed identity and persistence.

### 1.2 Vision
- Build FinanceCalc into a **top-10 global fintech planning platform** by trust, usefulness, and distribution reach.
- Offer localized, compliant, and transparent finance decision tools for consumers, advisors, and businesses.
- Become the default embedded calculation and decision intelligence layer for partner ecosystems.

### 1.3 Current status
- Stage: Early startup, product-market validation phase.
- Geographic center: India-centric feature depth with initial global-capable components (exchange and currency conversion).
- Product shape: 20+ calculators, AI decision/assistant endpoints, Firebase login, goal tracking, educational pages, and Pro page scaffolding.
- Deployment posture: Web app deployed on Vercel-style hosting with backend deployed on Python app hosting; environment-based integrations already present.

### 1.4 12-month transformation headline
In 12 months, FinanceCalc should move from calculator product to global fintech platform by delivering:
1. Multi-currency/multi-language core platform.
2. Regional compliance and policy controls.
3. Country packs (tax + credit + savings + insurance calculators).
4. Revenue engines (subscriptions, API, affiliate, white-label).
5. Go-to-market execution in phased regions with measurable CAC/LTV discipline.

### 1.5 North-star outcomes (12 months)
- 40-country live availability with 150-country readiness architecture.
- 1M registered users; 10% paid conversion in high-intent cohorts.
- $5M ARR run-rate potential from mixed B2C + B2B monetization.
- Compliance controls operationalized for major launch regions.

---

## 2) Repository & Application Overview

### 2.1 Current codebase structure
- `frontend/`: Next.js 16 + React 19 UI, calculators, Pro UX, decision pages, learn pages, dashboard.
- `backend/`: FastAPI API with routers/services/schemas, calculator services, AI orchestration, exchange/currency endpoints, user APIs.
- `firebase/`: Firebase configuration support.
- Root static HTML/JS calculators: legacy assets retained from earlier iteration.

### 2.2 Technology stack
- **Frontend:** Next.js (App Router), React 19, Tailwind CSS, TypeScript.
- **Backend:** FastAPI, Pydantic Settings, Uvicorn, SlowAPI rate-limiting.
- **AI:** OpenAI primary model path + Anthropic fallback path in orchestrator/decision flows.
- **Data/Auth:** Firebase Auth and Firestore usage for user-related persistence.
- **Analytics/UX libs:** Recharts, Sonner, jsPDF.

### 2.3 Architecture snapshot
1. User interacts with calculator or AI page in Next.js frontend.
2. Frontend sends typed payload to `/api/*` endpoints.
3. FastAPI validates schemas, enforces rate limits, returns standardized response models.
4. AI routes invoke tool/calc pipeline with deterministic fallback behavior.
5. Authenticated user actions persist calculations/goals to Firebase collections.

### 2.4 Current features (repository-validated)
- 20+ calculator slugs exposed via catalog + route pages.
- AI assistant endpoints: `/api/ai/assistant`, `/api/ai/chat`.
- Decision endpoint family for “what should I do” guidance.
- Goal and calculation history APIs with Firebase bearer token verification.
- Currency conversion and exchange-rate integrations present in backend routes/catalog.
- Security baseline: CORS, host checks, request-size checks, global + endpoint rate limiting, structured exception responses.

### 2.5 Live deployment status
- Frontend metadata and docs indicate production-hosted web experience.
- Backend readme includes production start/build instructions and environment model.
- Operational next step: formalize deployment runbook for multi-region and compliance-grade observability.

---

## 3) Current State Analysis

### 3.1 Implemented today
**Product**
- Financial calculator experience across lending, investing, retirement, taxation, debt, and budgeting categories.
- Initial premium positioning page with free/pro feature articulation.
- AI-based decision exploration and scenario framing.

**Platform**
- API schema discipline with reusable response envelope conventions.
- Caching/rate-limiting primitives and error normalization.
- Cloud-ready environment variable strategy.

### 3.2 Pending / gaps to close
- Full multi-region pricing/tax/legal and language rollout framework.
- Billing backend completion for subscription lifecycle and entitlement checks.
- Country-specific calculators beyond core global baseline.
- Regulatory workflows for GDPR/CCPA/PSD2 and KYC/AML event trails.
- B2B API packaging, API keys, usage plans, and partner SLAs.

### 3.3 Performance and maturity metrics (baseline + target framing)
| Area | Current Baseline (Expected) | 12-Month Target |
|---|---:|---:|
| API p95 latency | < 600ms for calculator calls | < 250ms in top regions |
| AI response p95 | 4-12s typical | < 5s with streaming + caching |
| Uptime objective | Best effort | 99.9% public SLA |
| Authenticated retention (M3) | Early-stage unknown | > 35% |
| Paid conversion from high-intent cohort | Early-stage | 8-12% |
| Country readiness score | India-first | 150-country architecture complete |

### 3.4 Product health KPIs to instrument immediately
- Calculator completion rate by country and device.
- Decision prompt-to-verdict completion time.
- Saved-goal activation and 30-day return rate.
- Pro upsell funnel (view -> click -> checkout -> paid).
- Currency conversion endpoint volume and failure ratio.
- Top tax/retirement calculator demand by market.
- User-reported trust score after AI recommendations.
- Support ticket root-cause distribution.

---

## 4) Global Market Opportunity

### 4.1 Why now
- Personal finance digital adoption is accelerating across emerging and developed markets.
- Consumers need transparent calculation + decision workflows during high-rate and high-inflation cycles.
- Embedded finance ecosystems need modular API-first calculation engines.

### 4.2 Addressable market model
- **Consumer TAM driver:** smartphone + online banking users needing loan/savings/retirement/tax planning.
- **SMB TAM driver:** founders and finance teams requiring debt, runway, pricing, tax, and payroll projection calculators.
- **B2B TAM driver:** banks/insurtech/brokers needing white-label financial intelligence APIs.

### 4.3 Competitive landscape (reference set)
Top benchmark companies to study for capability depth and go-to-market strategy:
- Wise (cross-border payments and transparent FX UX).
- Revolut (multi-product global finance super-app model).
- N26 (mobile-first consumer banking experience).
- Monzo (community-led product iteration and UX trust).
- Nubank (mass adoption in emerging markets).
- Stripe (developer platform, API quality, global payments).
- Adyen (enterprise-grade global acquiring).
- Plaid (financial data connectivity platform).
- Chime (US growth via fee-light proposition).
- SoFi (multi-product personal finance + lending stack).

### 4.4 FinanceCalc competitive thesis
FinanceCalc can win by combining transparent formulas, localized regulations, and AI explainability into one stack. Most incumbents excel in one or two dimensions; FinanceCalc can integrate all three with global localization and partner APIs.

---

## 5) Global Expansion Strategy

### 5.1 Multi-currency architecture (150+ currencies)
- Canonical money type: `{amount_minor, currency_code, precision, source_rate_timestamp}`.
- Dual persistence: original currency + normalized reporting currency.
- Scheduled FX refresh + fallback hierarchy (primary provider, secondary provider, cached stale-safe rates).
- Currency rounding policy matrix by ISO code.

### 5.2 Localization strategy (20+ languages with RTL)
- Internationalization layer in frontend with locale routing and translation namespaces.
- Number/date/currency formatting through locale-aware utility layer.
- RTL support for Arabic, Hebrew, Urdu with mirrored layout tokens.
- Region-specific legal/educational text libraries.

### 5.3 Compliance strategy by region
- GDPR-ready data lifecycle controls (consent, export, deletion) for EEA/UK contexts.
- CCPA/CPRA consent and DSAR pathways for US state privacy regimes.
- PSD2 and open banking interaction boundaries for EU fintech workflows.
- KYC/AML risk scoring and document workflow pluggability for regulated flows.

### 5.4 Payment processing strategy
- Global default: Stripe for broad card + wallet coverage.
- Regional rails: Razorpay/PayU (India), Mercado Pago (LATAM), Flutterwave/Paystack (Africa), local APM providers in APAC and EU.
- Subscription billing service with invoice + tax receipt localization.

### 5.5 Tax and policy calculator strategy
- Country tax engine contracts define slab/rate/allowance logic versioned by tax year.
- Calculator packs ship per region (US, UK, EU-major, GCC, APAC, LATAM, Africa).
- Compliance advisory text must be “educational, not legal/tax advice.”

---

## 6) Phased Implementation Plan

### Phase 1 (Months 1-4): Foundation & Core Expansion
- Implement currency core, locale framework, and regional configuration service.
- Ship billing identity, entitlement service, and basic Pro enforcement.
- Stand up analytics instrumentation, error observability, and SLO dashboards.
- Launch 5-language support and 20-country go-live capability.

### Phase 2 (Months 5-8): Regional Products
- Ship 30+ new country calculators and first tax engine cohorts.
- Introduce region-specific AI scenarios and explainability templates.
- Deploy compliance controls (consent, deletion, policy banners) by region.
- Expand to 60+ countries with localized content and onboarding.

### Phase 3 (Months 9-12): Network & Monetization
- Scale Pro/Business tiers, team features, and API marketplace launch.
- Introduce affiliate rails and partner payout reporting.
- Expand to 100 countries live and 150-country technical readiness.
- Finalize investor-grade reporting packs and board KPI cadence.

### Phase 4 (Year 2): Scale
- Mobile apps, open banking integrations, advanced underwriting scenarios.
- Enterprise SLAs, SOC2-type maturity path, and deeper data infrastructure.

### Phase 5 (Year 3): Enterprise & Platform
- White-label everywhere: banks, payroll, brokers, accounting suites.
- Regional operating entities and policy automation at scale.

### 6.1 Program governance
- Weekly product-engineering-compliance review.
- Monthly country launch readiness scorecard.
- Quarterly budget reallocation based on CAC payback and churn data.

---

## 7) Technical Implementation Details

### 7.1 Multi-currency system design
**Core modules**
- `fx_provider_client` for resilient rate sourcing and signatures.
- `money_math` for precision-safe operations and rounding policy.
- `fx_cache_store` for region-aware TTL and stale-while-revalidate.
- `currency_presenter` for locale formatting and symbol behavior.
- `fx_audit_log` for traceability and dispute review.

**Data contracts (example)**
```json
{
  "amount_minor": 125000,
  "currency": "USD",
  "display": "$1,250.00",
  "fx": {
    "base": "USD",
    "quote": "INR",
    "rate": 83.2104,
    "timestamp": "2026-07-25T00:00:00Z",
    "provider": "primary"
  }
}
```

### 7.2 i18n framework
- Add locale middleware and `/{locale}` route grouping.
- Translation keys separated by domain: common, calculators, dashboard, legal, upsell.
- Translation QA pipeline with missing-key detection in CI.

### 7.3 Regional compliance layer
- Policy engine with country/state and product-surface conditions.
- Consent service storing purpose, jurisdiction, timestamp, user agent, and version.
- Data governance API for export/delete access requests.

### 7.4 Payment integration blueprint
- Billing microservice for plans, invoices, proration, retries, and webhooks.
- Payment adapter interface for provider-swappable flows.
- Tax-inclusive receipt generation based on user region.

### 7.5 KYC/AML verification
- Risk tiers: low, medium, high based on transaction/usage profile.
- Document ingestion + liveness + sanctions/PEP checks via provider integrations.
- Case-management queue for manual review and audit notes.

### 7.6 B2B API marketplace
- API key issuance + scoped permissions + rate plans.
- Usage metering + invoice integration.
- API docs portal + SDK quickstarts + status page.

### 7.7 White-label solution
- Tenant model with custom branding, domain mapping, feature flags, and policy overlays.
- Tenant analytics isolation and export APIs.
- Contract-level SLA + support routing.

### 7.8 Affiliate network
- Referral attribution links and event validation.
- Commission rule engine by product/region.
- Fraud prevention checks (click stuffing, duplicate attribution, abnormal conversion curves).

---

## 8) New Services for 150+ Countries

### 8.1 Regional tax engines
| Region | Core modules |
|---|---|
| US | Federal tax, state add-ons, filing status, deductions, payroll withholding estimator |
| UK | PAYE bands, NI contributions, pension tax relief, student loan deductions |
| EU | Country adapters (DE/FR/IT/ES/NL/PL), social contribution modules |
| APAC | India/Australia/Singapore/Japan/Korea/HK frameworks and annual updates |
| LATAM | Brazil/Mexico/Chile/Colombia/Peru tax and inflation-linked scenarios |
| Africa | Nigeria/Kenya/South Africa/Ghana/Egypt baseline and expansion adapters |

### 8.2 Country-specific calculator families (50+)
- Family 1: Mortgage affordability and amortization by local norms.
- Family 2: Net salary and payroll contribution estimators.
- Family 3: Retirement corpus and withdrawal by social systems.
- Family 4: Student loan payoff and refinancing comparators.
- Family 5: SME break-even, cash runway, and debt-service ratios.
- Family 6: Insurance premium estimators (life, health, auto, property).
- Family 7: Rental yield, cap rate, and landlord ROI calculators.
- Family 8: Inflation and purchasing-power protectors.
- Family 9: Currency and remittance impact analyzer.
- Family 10: Tax optimization and filing preparation estimators.

### 8.3 Regional AI decision scenarios
- Rent vs buy with local mortgage rates, rent inflation, and property taxes.
- Debt snowball/avalanche with country-specific credit products.
- Retirement readiness under local inflation and pension assumptions.
- Cross-border relocation finance planning with currency and tax deltas.
- SMB working-capital recommendations based on local lending practices.

### 8.4 Insurance calculators
- Life cover adequacy (income replacement + liabilities + goals).
- Health premium forecast by age, family size, and region.
- Vehicle and property insurance affordability ratio calculators.

### 8.5 Business & corporate finance tools
- Revenue break-even and contribution margin toolkit.
- Working capital cycle diagnostics.
- Scenario planning for debt covenants and refinancing decisions.
- Regional payroll burden and employer tax estimator.
- Cross-border pricing and FX margin impact analyzer.

---

## 9) Monetization Strategy

### 9.1 Tiering model
| Tier | Audience | Indicative price | Core value |
|---|---|---:|---|
| Free | New users | $0 | Calculator access + limited AI + onboarding |
| Pro | Individuals | $8-15/mo regionalized | Unlimited AI, goal tracking, exports, premium scenarios |
| Business | SMB/Advisors | $39-149/mo | Team seats, shared workspaces, advanced reports |
| Enterprise | Institutions | Custom annual contracts | API, SSO, white-label, SLA, compliance reporting |

### 9.2 Revenue streams
- Recurring subscriptions (B2C/B2B).
- API usage billing for embedded calculator services.
- Affiliate commissions from trusted financial product referrals.
- White-label licensing and managed implementation fees.
- Partner analytics and premium advisory modules.

### 9.3 Pricing localization principles
- Purchasing power parity bands by country cluster.
- Local payment methods and tax-inclusive billing where required.
- Annual plans priced to improve retention and cash conversion.

---

## 10) Go-to-Market Plan

### 10.1 Region-by-region rollout
1. **Wave 1:** India, UAE, UK, Singapore, Australia.
2. **Wave 2:** US, Canada, Germany, France, Netherlands, Saudi Arabia.
3. **Wave 3:** Brazil, Mexico, South Africa, Nigeria, Indonesia, Philippines.
4. **Wave 4:** Remaining high-potential and long-tail markets to reach 150+ readiness.

### 10.2 Marketing channels
- SEO calculator landing pages by intent + country.
- Influencer/creator partnerships in personal finance niches.
- Performance marketing for high-LTV calculators and AI scenarios.
- Lifecycle email/push journeys for activation and upgrade.
- Community education campaigns (webinars, guides, templates).

### 10.3 Partnership strategy
- Banking and neobank referral partnerships.
- Payroll and HRMS integrations for salary/tax use cases.
- Insurance and brokerage co-branded experiences.
- Accounting/ERP ecosystem add-ons via APIs.

### 10.4 Sales funnel blueprint
- Acquisition -> Calculator engagement -> AI scenario depth -> Goal setup -> Trial prompt -> Paid conversion -> Expansion/upsell.

---

## 11) Business Projections (Year 1-3)

### 11.1 User and revenue targets (illustrative investor model)
| Year | Registered users | Paid users | ARR (run-rate) | Countries active |
|---|---:|---:|---:|---:|
| Year 1 | 1,000,000 | 70,000 | $5M | 40 |
| Year 2 | 10,000,000 | 500,000 | $50M | 100 |
| Year 3 | 50,000,000 | 2,000,000 | $200M | 150+ |

### 11.2 Geographic distribution target (Year 3)
| Region | Share of active users |
|---|---:|
| APAC | 32% |
| Europe | 21% |
| North America | 18% |
| LATAM | 14% |
| Middle East | 8% |
| Africa | 7% |

### 11.3 Cost structure model
- Engineering and product payroll.
- Cloud/API cost (AI + infra + observability).
- Compliance/legal and market-entry operations.
- Marketing and partnerships.
- Support and success operations.

### 11.4 Key unit economics to defend
- CAC payback < 9 months (B2C blended).
- Gross margin > 75% after AI cost optimization.
- Annual logo retention > 90% for Business/Enterprise.
- NRR > 115% for B2B cohorts by Year 3.

---

## 12) Risk Analysis & Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| Regulatory shifts | Product restrictions, launch delays | Maintain modular compliance engine, external counsel network, jurisdiction checklists |
| Model hallucinations in AI guidance | Trust and liability risk | Constrain with calculator-backed reasoning, citations, disclaimer and safety filters |
| FX provider outages | Currency conversion failures | Multi-provider fallback and stale-safe cache policy |
| Payment failures | Revenue leakage and churn | Retry logic, smart routing, and local payment options |
| Security incident | Reputation and legal exposure | Least privilege, encryption, logging, secret rotation, incident drills |
| Execution bandwidth | Roadmap slippage | Phase gates, KPI-driven prioritization, partner augmentations |

---

## 13) Setup & Deployment Guide

### 13.1 Local development setup
```bash
# Frontend
cd /home/runner/work/financecalc/financecalc/frontend
npm install
npm run dev

# Backend
cd /home/runner/work/financecalc/financecalc/backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### 13.2 Environment configuration
- Backend env: API model keys, Firebase credentials, exchange API, email provider, CORS/hosts/rate limits.
- Frontend env: API base URL, Firebase client config, analytics measurement key.

### 13.3 Production deployment
- Frontend: Vercel (or equivalent) with regional edge strategy.
- Backend: containerized FastAPI deployment with autoscaling and health probes.
- Observability: central logs, metrics dashboard, error traces, incident alerting.

### 13.4 Monitoring and maintenance
- SLO dashboard: latency, availability, error rates by endpoint and region.
- Billing alerts for payment retries, involuntary churn, and webhook failures.
- FX freshness monitor and provider quality score.
- Data governance audit reports and policy version control.

---

## 14) Next Steps & Recommendations

### 14.1 Immediate actions (next 14 days)
- Finalize global architecture RFC: currency, locale, compliance, billing boundaries.
- Create country-priority scorecard and launch Wave 1 execution squad.
- Implement instrumentation for funnel and reliability baselines.
- Design entitlement service interfaces and billing webhook handlers.

### 14.2 90-day plan
- Ship multi-currency core and 5-language MVP.
- Launch first country packs and localized calculator SEO pages.
- Enable subscription entitlements and analytics-backed upsell flows.
- Establish compliance operations for target launch regions.

### 14.3 Resource requirements
- Product: PMs for consumer, platform, and partnerships.
- Engineering: frontend, backend, data, SRE, security, ML platform support.
- Operations: compliance/legal, finance, partnerships, customer success.

### 14.4 Success metrics
- Country launch velocity and post-launch activation rate.
- Revenue mix across subscriptions, API, affiliate, and enterprise contracts.
- AI recommendation trust and adoption score.
- SLA adherence and incident MTTR improvements.

---

## Appendix A: 150+ Country Rollout Service Blueprint

This appendix defines a practical country-by-country activation template. Each entry includes market cluster, language baseline, regulatory emphasis, payments focus, and initial calculator pack.

### 8.A Country Activation Entries

#### Country 1: United States
- Region cluster: North America.
- Localization baseline: English/Spanish.
- Compliance emphasis: CCPA + state privacy + financial disclosure controls.
- Payment coverage priority: Cards + ACH + wallets.
- Initial calculator pack: Tax, mortgage, student loans, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 2: Canada
- Region cluster: North America.
- Localization baseline: English/French.
- Compliance emphasis: PIPEDA-oriented privacy handling.
- Payment coverage priority: Cards + Interac-compatible methods.
- Initial calculator pack: Tax, mortgage, RRSP-style retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 3: Mexico
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Consumer disclosure + data privacy adaptation.
- Payment coverage priority: Cards + SPEI-local options.
- Initial calculator pack: Payroll tax, remittance, budgeting.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 4: Brazil
- Region cluster: LATAM.
- Localization baseline: Portuguese.
- Compliance emphasis: LGPD-aligned privacy compliance.
- Payment coverage priority: Cards + PIX support path.
- Initial calculator pack: Loan, inflation, salary tax, SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 5: Argentina
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Privacy + inflation communication controls.
- Payment coverage priority: Cards + bank transfer.
- Initial calculator pack: Inflation hedge, savings, FX impact.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 6: Chile
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Data rights + disclosure consistency.
- Payment coverage priority: Cards + local transfers.
- Initial calculator pack: Mortgage, pension, tax baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 7: Colombia
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Privacy and consumer finance clarity.
- Payment coverage priority: Cards + local payout rails.
- Initial calculator pack: Debt payoff, loan comparison, tax.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 8: Peru
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Data usage transparency.
- Payment coverage priority: Cards + transfer methods.
- Initial calculator pack: Savings, retirement, loan affordability.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 9: Uruguay
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Cross-border data transfer governance.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Personal tax, pension modeling.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 10: Paraguay
- Region cluster: LATAM.
- Localization baseline: Spanish/Guarani.
- Compliance emphasis: Consumer protection messaging.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budgeting, savings, loan tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 11: Bolivia
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Localization + disclosure.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Inflation, debt, savings.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 12: Ecuador
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Consumer finance transparency.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget, debt, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 13: Venezuela
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Operational risk and policy adaptation.
- Payment coverage priority: Cards + transfer where available.
- Initial calculator pack: Inflation and purchasing power tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 14: Panama
- Region cluster: LATAM.
- Localization baseline: Spanish/English.
- Compliance emphasis: Privacy and digital contract clarity.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: SME cashflow, mortgage, tax.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 15: Costa Rica
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Data rights and consent.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and retirement planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 16: Guatemala
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Consumer disclosures.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Debt, budget, remittance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 17: Honduras
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Privacy baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 18: El Salvador
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Digital finance policy adaptation.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget, loan, tax baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 19: Nicaragua
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Consumer rights communication.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Income budget, debt payoff.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 20: Dominican Republic
- Region cluster: LATAM.
- Localization baseline: Spanish.
- Compliance emphasis: Consent + user-right handling.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Mortgage and retirement basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 21: Jamaica
- Region cluster: Caribbean.
- Localization baseline: English.
- Compliance emphasis: Data governance baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings, debt, tax baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 22: Trinidad and Tobago
- Region cluster: Caribbean.
- Localization baseline: English.
- Compliance emphasis: Disclosure + consent policy.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: SME and household calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 23: Bahamas
- Region cluster: Caribbean.
- Localization baseline: English.
- Compliance emphasis: Data transfer controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Retirement and wealth calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 24: Barbados
- Region cluster: Caribbean.
- Localization baseline: English.
- Compliance emphasis: Privacy and consumer notices.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and investment planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 25: United Kingdom
- Region cluster: Europe.
- Localization baseline: English.
- Compliance emphasis: UK GDPR + financial promotions control.
- Payment coverage priority: Cards + bank transfer + open banking rails.
- Initial calculator pack: PAYE tax, mortgage, pension.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 26: Ireland
- Region cluster: Europe.
- Localization baseline: English/Irish.
- Compliance emphasis: GDPR controls + consent records.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax, mortgage, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 27: Germany
- Region cluster: Europe.
- Localization baseline: German.
- Compliance emphasis: GDPR + strong data minimization.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Income tax, pension, housing.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 28: France
- Region cluster: Europe.
- Localization baseline: French.
- Compliance emphasis: GDPR + consumer disclosure quality.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax and social contribution pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 29: Netherlands
- Region cluster: Europe.
- Localization baseline: Dutch/English.
- Compliance emphasis: GDPR + transparency logs.
- Payment coverage priority: iDEAL + cards + SEPA.
- Initial calculator pack: Mortgage, pension, tax.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 30: Belgium
- Region cluster: Europe.
- Localization baseline: Dutch/French/German.
- Compliance emphasis: GDPR multilingual notices.
- Payment coverage priority: Bancontact + SEPA + cards.
- Initial calculator pack: Tax, pension, salary.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 31: Luxembourg
- Region cluster: Europe.
- Localization baseline: French/German/English.
- Compliance emphasis: Cross-border data governance.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax and wealth planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 32: Switzerland
- Region cluster: Europe.
- Localization baseline: German/French/Italian.
- Compliance emphasis: Data and financial advice disclaimers.
- Payment coverage priority: Cards + transfers.
- Initial calculator pack: Investment and retirement planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 33: Austria
- Region cluster: Europe.
- Localization baseline: German.
- Compliance emphasis: GDPR + localization clarity.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax, pension, mortgage.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 34: Spain
- Region cluster: Europe.
- Localization baseline: Spanish.
- Compliance emphasis: GDPR + financial marketing controls.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax, housing, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 35: Portugal
- Region cluster: Europe.
- Localization baseline: Portuguese.
- Compliance emphasis: GDPR with strong consent tracking.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax and savings calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 36: Italy
- Region cluster: Europe.
- Localization baseline: Italian.
- Compliance emphasis: GDPR + consumer rights process.
- Payment coverage priority: SEPA + cards.
- Initial calculator pack: Tax, pension, mortgage.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 37: Poland
- Region cluster: Europe.
- Localization baseline: Polish.
- Compliance emphasis: GDPR localization and user rights.
- Payment coverage priority: BLIK + cards + SEPA.
- Initial calculator pack: Tax, debt, savings.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 38: Czech Republic
- Region cluster: Europe.
- Localization baseline: Czech.
- Compliance emphasis: GDPR + policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Mortgage and household finance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 39: Slovakia
- Region cluster: Europe.
- Localization baseline: Slovak.
- Compliance emphasis: GDPR + transparency norms.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and savings calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 40: Hungary
- Region cluster: Europe.
- Localization baseline: Hungarian.
- Compliance emphasis: GDPR + local tax language.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax, inflation, debt.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 41: Romania
- Region cluster: Europe.
- Localization baseline: Romanian.
- Compliance emphasis: GDPR controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget, mortgage, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 42: Bulgaria
- Region cluster: Europe.
- Localization baseline: Bulgarian.
- Compliance emphasis: GDPR controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 43: Greece
- Region cluster: Europe.
- Localization baseline: Greek.
- Compliance emphasis: GDPR + consumer finance disclosures.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and retirement pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 44: Cyprus
- Region cluster: Europe.
- Localization baseline: Greek/English.
- Compliance emphasis: GDPR + cross-border policy.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax + wealth tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 45: Croatia
- Region cluster: Europe.
- Localization baseline: Croatian.
- Compliance emphasis: GDPR localization.
- Payment coverage priority: Cards + SEPA.
- Initial calculator pack: Loan and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 46: Slovenia
- Region cluster: Europe.
- Localization baseline: Slovene.
- Compliance emphasis: GDPR localization.
- Payment coverage priority: Cards + SEPA.
- Initial calculator pack: Tax and retirement baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 47: Serbia
- Region cluster: Europe.
- Localization baseline: Serbian.
- Compliance emphasis: Regional privacy and disclosure controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Debt and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 48: Bosnia and Herzegovina
- Region cluster: Europe.
- Localization baseline: Bosnian/Croatian/Serbian.
- Compliance emphasis: Data rights baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 49: Montenegro
- Region cluster: Europe.
- Localization baseline: Montenegrin.
- Compliance emphasis: Policy disclosure controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and loan tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 50: North Macedonia
- Region cluster: Europe.
- Localization baseline: Macedonian/Albanian.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget, debt, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 51: Albania
- Region cluster: Europe.
- Localization baseline: Albanian.
- Compliance emphasis: Consumer transparency baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and income planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 52: Moldova
- Region cluster: Europe.
- Localization baseline: Romanian/Russian.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and inflation.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 53: Ukraine
- Region cluster: Europe.
- Localization baseline: Ukrainian.
- Compliance emphasis: Data handling and resilience controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Debt and budget stability tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 54: Lithuania
- Region cluster: Europe.
- Localization baseline: Lithuanian.
- Compliance emphasis: GDPR full controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 55: Latvia
- Region cluster: Europe.
- Localization baseline: Latvian.
- Compliance emphasis: GDPR full controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and tax.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 56: Estonia
- Region cluster: Europe.
- Localization baseline: Estonian/English.
- Compliance emphasis: GDPR + digital identity readiness.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and startup tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 57: Norway
- Region cluster: Europe.
- Localization baseline: Norwegian.
- Compliance emphasis: Strong privacy + transparency obligations.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax, pension, housing.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 58: Sweden
- Region cluster: Europe.
- Localization baseline: Swedish.
- Compliance emphasis: Strong privacy and disclosures.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Retirement and investment tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 59: Denmark
- Region cluster: Europe.
- Localization baseline: Danish.
- Compliance emphasis: Privacy and policy controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and pension pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 60: Finland
- Region cluster: Europe.
- Localization baseline: Finnish/Swedish.
- Compliance emphasis: Privacy controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings, tax, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 61: Iceland
- Region cluster: Europe.
- Localization baseline: Icelandic/English.
- Compliance emphasis: Data governance baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 62: Malta
- Region cluster: Europe.
- Localization baseline: English/Maltese.
- Compliance emphasis: GDPR + fintech compliance baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and wealth tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 63: Turkey
- Region cluster: Europe/Asia.
- Localization baseline: Turkish.
- Compliance emphasis: Data and financial communication controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Inflation + debt + savings.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 64: Russia
- Region cluster: Europe/Asia.
- Localization baseline: Russian.
- Compliance emphasis: Regional legal and policy adaptation.
- Payment coverage priority: Cards + transfer alternatives.
- Initial calculator pack: Budget and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 65: Georgia
- Region cluster: Europe/Asia.
- Localization baseline: Georgian/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and mortgage baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 66: Armenia
- Region cluster: Europe/Asia.
- Localization baseline: Armenian.
- Compliance emphasis: Localization + disclosures.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and household finance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 67: Azerbaijan
- Region cluster: Europe/Asia.
- Localization baseline: Azerbaijani.
- Compliance emphasis: Localization + privacy baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and debt planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 68: Kazakhstan
- Region cluster: Central Asia.
- Localization baseline: Kazakh/Russian.
- Compliance emphasis: Data and disclosure standards.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and retirement tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 69: Uzbekistan
- Region cluster: Central Asia.
- Localization baseline: Uzbek/Russian.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings, debt, tax baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 70: Kyrgyzstan
- Region cluster: Central Asia.
- Localization baseline: Kyrgyz/Russian.
- Compliance emphasis: Localization controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 71: Tajikistan
- Region cluster: Central Asia.
- Localization baseline: Tajik/Russian.
- Compliance emphasis: Localization controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Debt and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 72: Turkmenistan
- Region cluster: Central Asia.
- Localization baseline: Turkmen/Russian.
- Compliance emphasis: Policy adaptation.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and inflation tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 73: India
- Region cluster: APAC.
- Localization baseline: English/Hindi + regional languages.
- Compliance emphasis: Data privacy roadmap + financial disclosures.
- Payment coverage priority: UPI + cards + netbanking.
- Initial calculator pack: Tax regimes, EMI, SIP, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 74: Pakistan
- Region cluster: APAC.
- Localization baseline: Urdu/English.
- Compliance emphasis: Localization + data controls.
- Payment coverage priority: Cards + transfer + wallet options.
- Initial calculator pack: Budget, debt, remittance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 75: Bangladesh
- Region cluster: APAC.
- Localization baseline: Bangla/English.
- Compliance emphasis: Data governance baseline.
- Payment coverage priority: Cards + mobile wallets.
- Initial calculator pack: Savings, debt, inflation.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 76: Sri Lanka
- Region cluster: APAC.
- Localization baseline: Sinhala/Tamil/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget, tax, retirement baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 77: Nepal
- Region cluster: APAC.
- Localization baseline: Nepali.
- Compliance emphasis: Localization and consent baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and household finance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 78: Bhutan
- Region cluster: APAC.
- Localization baseline: Dzongkha/English.
- Compliance emphasis: Policy adaptation baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 79: Maldives
- Region cluster: APAC.
- Localization baseline: Dhivehi/English.
- Compliance emphasis: Data and disclosure controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tourism-worker personal finance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 80: Afghanistan
- Region cluster: APAC.
- Localization baseline: Dari/Pashto.
- Compliance emphasis: Operational and policy constraints.
- Payment coverage priority: Transfer-focused where possible.
- Initial calculator pack: Budget and remittance planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 81: China
- Region cluster: APAC.
- Localization baseline: Simplified Chinese.
- Compliance emphasis: Data localization and policy controls.
- Payment coverage priority: Wallets + cards + transfer.
- Initial calculator pack: Savings, mortgage, retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 82: Japan
- Region cluster: APAC.
- Localization baseline: Japanese.
- Compliance emphasis: Strong disclosure expectations.
- Payment coverage priority: Cards + bank transfer.
- Initial calculator pack: Mortgage, pension, tax packs.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 83: South Korea
- Region cluster: APAC.
- Localization baseline: Korean.
- Compliance emphasis: Privacy controls and clear user notices.
- Payment coverage priority: Cards + transfer + wallets.
- Initial calculator pack: Debt and investment planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 84: Taiwan
- Region cluster: APAC.
- Localization baseline: Traditional Chinese.
- Compliance emphasis: Data and consumer policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and retirement calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 85: Hong Kong
- Region cluster: APAC.
- Localization baseline: Chinese/English.
- Compliance emphasis: Data protection controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax, investment, housing.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 86: Macau
- Region cluster: APAC.
- Localization baseline: Chinese/Portuguese.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household budget + investment.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 87: Mongolia
- Region cluster: APAC.
- Localization baseline: Mongolian.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 88: Indonesia
- Region cluster: APAC.
- Localization baseline: Indonesian.
- Compliance emphasis: Privacy baseline + consumer disclosure.
- Payment coverage priority: Cards + bank transfer + wallet.
- Initial calculator pack: Loan, budget, tax baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 89: Malaysia
- Region cluster: APAC.
- Localization baseline: Malay/English/Chinese.
- Compliance emphasis: Data controls + finance disclosures.
- Payment coverage priority: Cards + FPX-style rails.
- Initial calculator pack: Tax and retirement tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 90: Singapore
- Region cluster: APAC.
- Localization baseline: English/Chinese/Malay/Tamil.
- Compliance emphasis: Strong compliance expectations.
- Payment coverage priority: Cards + bank transfer + wallets.
- Initial calculator pack: Tax, CPF-style retirement, investment.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 91: Thailand
- Region cluster: APAC.
- Localization baseline: Thai.
- Compliance emphasis: Policy localization and disclosure.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and savings pack.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 92: Vietnam
- Region cluster: APAC.
- Localization baseline: Vietnamese.
- Compliance emphasis: Data and disclosure controls.
- Payment coverage priority: Cards + transfer + wallet.
- Initial calculator pack: Debt, savings, SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 93: Philippines
- Region cluster: APAC.
- Localization baseline: Filipino/English.
- Compliance emphasis: Privacy baseline.
- Payment coverage priority: Cards + transfer + wallet.
- Initial calculator pack: Remittance and budgeting tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 94: Cambodia
- Region cluster: APAC.
- Localization baseline: Khmer.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings, debt, inflation.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 95: Laos
- Region cluster: APAC.
- Localization baseline: Lao.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household budget calculators.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 96: Myanmar
- Region cluster: APAC.
- Localization baseline: Burmese.
- Compliance emphasis: Operational policy constraints.
- Payment coverage priority: Transfer-led payments.
- Initial calculator pack: Budget and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 97: Brunei
- Region cluster: APAC.
- Localization baseline: Malay/English.
- Compliance emphasis: Disclosure and policy baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and retirement planning.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 98: Timor-Leste
- Region cluster: APAC.
- Localization baseline: Tetum/Portuguese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 99: Australia
- Region cluster: APAC.
- Localization baseline: English.
- Compliance emphasis: Privacy and consumer standards.
- Payment coverage priority: Cards + bank transfer.
- Initial calculator pack: Tax, superannuation, mortgage.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 100: New Zealand
- Region cluster: APAC.
- Localization baseline: English/Maori.
- Compliance emphasis: Privacy and disclosure controls.
- Payment coverage priority: Cards + bank transfer.
- Initial calculator pack: Tax, KiwiSaver-style retirement.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 101: Papua New Guinea
- Region cluster: APAC.
- Localization baseline: English/Tok Pisin.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and savings.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 102: Fiji
- Region cluster: APAC.
- Localization baseline: English/Fijian/Hindi.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance and debt.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 103: Solomon Islands
- Region cluster: APAC.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and budgeting.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 104: Vanuatu
- Region cluster: APAC.
- Localization baseline: Bislama/English/French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 105: Samoa
- Region cluster: APAC.
- Localization baseline: Samoan/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 106: Tonga
- Region cluster: APAC.
- Localization baseline: Tongan/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and debt.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 107: Kiribati
- Region cluster: APAC.
- Localization baseline: English/Gilbertese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 108: Micronesia
- Region cluster: APAC.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and savings basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 109: Palau
- Region cluster: APAC.
- Localization baseline: English/Palauan.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 110: Marshall Islands
- Region cluster: APAC.
- Localization baseline: Marshallese/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 111: Nauru
- Region cluster: APAC.
- Localization baseline: English/Nauruan.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 112: Tuvalu
- Region cluster: APAC.
- Localization baseline: Tuvaluan/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 113: United Arab Emirates
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Data privacy + financial promotions controls.
- Payment coverage priority: Cards + wallets + transfer.
- Initial calculator pack: Mortgage, savings, tax-lite expat tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 114: Saudi Arabia
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Regulatory communication controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings, debt, family finance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 115: Qatar
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Policy localization and data controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Mortgage and household tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 116: Kuwait
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 117: Bahrain
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Investment and mortgage baseline.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 118: Oman
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household and retirement tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 119: Israel
- Region cluster: Middle East.
- Localization baseline: Hebrew/Arabic/English.
- Compliance emphasis: Privacy and disclosure controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and retirement tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 120: Jordan
- Region cluster: Middle East.
- Localization baseline: Arabic/English.
- Compliance emphasis: Localization and disclosure.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Debt and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 121: Lebanon
- Region cluster: Middle East.
- Localization baseline: Arabic/French/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Inflation and savings stability tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 122: Iraq
- Region cluster: Middle East.
- Localization baseline: Arabic/Kurdish.
- Compliance emphasis: Localization and operational controls.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 123: Iran
- Region cluster: Middle East.
- Localization baseline: Persian.
- Compliance emphasis: Policy constraints and localization.
- Payment coverage priority: Transfer-focused where feasible.
- Initial calculator pack: Budget and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 124: Egypt
- Region cluster: Middle East/Africa.
- Localization baseline: Arabic/English.
- Compliance emphasis: Privacy and disclosure controls.
- Payment coverage priority: Cards + transfer + wallets.
- Initial calculator pack: Savings, debt, SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 125: Morocco
- Region cluster: Africa.
- Localization baseline: Arabic/French.
- Compliance emphasis: Data and disclosure localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Loan and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 126: Algeria
- Region cluster: Africa.
- Localization baseline: Arabic/French.
- Compliance emphasis: Data and disclosure localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 127: Tunisia
- Region cluster: Africa.
- Localization baseline: Arabic/French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and household finance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 128: Libya
- Region cluster: Africa.
- Localization baseline: Arabic.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 129: Sudan
- Region cluster: Africa.
- Localization baseline: Arabic/English.
- Compliance emphasis: Operational policy controls.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 130: South Sudan
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Household finance basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 131: Ethiopia
- Region cluster: Africa.
- Localization baseline: Amharic/English.
- Compliance emphasis: Localization + consumer disclosure.
- Payment coverage priority: Cards + transfer where available.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 132: Eritrea
- Region cluster: Africa.
- Localization baseline: Tigrinya/Arabic/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 133: Djibouti
- Region cluster: Africa.
- Localization baseline: French/Arabic.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 134: Somalia
- Region cluster: Africa.
- Localization baseline: Somali/Arabic.
- Compliance emphasis: Operational policy constraints.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Remittance and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 135: Kenya
- Region cluster: Africa.
- Localization baseline: English/Swahili.
- Compliance emphasis: Data/privacy baseline + mobile-money integration focus.
- Payment coverage priority: Cards + mobile money + transfer.
- Initial calculator pack: SME, budget, debt, savings.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 136: Uganda
- Region cluster: Africa.
- Localization baseline: English/Swahili.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + mobile money + transfer.
- Initial calculator pack: Household and SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 137: Tanzania
- Region cluster: Africa.
- Localization baseline: Swahili/English.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + mobile money + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 138: Rwanda
- Region cluster: Africa.
- Localization baseline: Kinyarwanda/English/French.
- Compliance emphasis: Policy localization.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 139: Burundi
- Region cluster: Africa.
- Localization baseline: Kirundi/French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 140: Democratic Republic of the Congo
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 141: Republic of the Congo
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household finance basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 142: Gabon
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 143: Cameroon
- Region cluster: Africa.
- Localization baseline: French/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: SME and household tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 144: Central African Republic
- Region cluster: Africa.
- Localization baseline: French/Sango.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 145: Chad
- Region cluster: Africa.
- Localization baseline: French/Arabic.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 146: Niger
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 147: Mali
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Savings and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 148: Burkina Faso
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Household finance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 149: Senegal
- Region cluster: Africa.
- Localization baseline: French/Wolof.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer + mobile wallets.
- Initial calculator pack: Budget and SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 150: Gambia
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 151: Guinea
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 152: Guinea-Bissau
- Region cluster: Africa.
- Localization baseline: Portuguese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Household budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 153: Sierra Leone
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 154: Liberia
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 155: Ghana
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Data and consumer disclosure baseline.
- Payment coverage priority: Cards + transfer + mobile money.
- Initial calculator pack: Savings, debt, SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 156: Togo
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Household finance basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 157: Benin
- Region cluster: Africa.
- Localization baseline: French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 158: Nigeria
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Data/privacy and financial communication controls.
- Payment coverage priority: Cards + transfer + wallets.
- Initial calculator pack: SME, debt, tax-lite, remittance.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 159: Equatorial Guinea
- Region cluster: Africa.
- Localization baseline: Spanish/French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and savings tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 160: Sao Tome and Principe
- Region cluster: Africa.
- Localization baseline: Portuguese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Household finance basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 161: Angola
- Region cluster: Africa.
- Localization baseline: Portuguese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 162: Namibia
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and retirement basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 163: Botswana
- Region cluster: Africa.
- Localization baseline: English/Setswana.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 164: Zimbabwe
- Region cluster: Africa.
- Localization baseline: English/Shona/Ndebele.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Inflation and budget tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 165: Zambia
- Region cluster: Africa.
- Localization baseline: English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Household and SME tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 166: Malawi
- Region cluster: Africa.
- Localization baseline: English/Chichewa.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 167: Mozambique
- Region cluster: Africa.
- Localization baseline: Portuguese.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and loan tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 168: Madagascar
- Region cluster: Africa.
- Localization baseline: Malagasy/French.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 169: Comoros
- Region cluster: Africa.
- Localization baseline: Comorian/French/Arabic.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 170: Mauritius
- Region cluster: Africa.
- Localization baseline: English/French.
- Compliance emphasis: Policy localization with strong service quality.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Tax and investment tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 171: Seychelles
- Region cluster: Africa.
- Localization baseline: English/French/Creole.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Wealth and retirement basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 172: South Africa
- Region cluster: Africa.
- Localization baseline: English/Zulu/Afrikaans + others.
- Compliance emphasis: POPIA privacy controls.
- Payment coverage priority: Cards + EFT + wallets.
- Initial calculator pack: Tax, retirement, debt, SME.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 173: Lesotho
- Region cluster: Africa.
- Localization baseline: Sesotho/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Savings and debt basics.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 174: Eswatini
- Region cluster: Africa.
- Localization baseline: Swati/English.
- Compliance emphasis: Localization baseline.
- Payment coverage priority: Cards + transfer.
- Initial calculator pack: Budget and household tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

#### Country 175: Yemen
- Region cluster: Middle East.
- Localization baseline: Arabic.
- Compliance emphasis: Operational policy constraints.
- Payment coverage priority: Transfer-focused.
- Initial calculator pack: Budget and remittance tools.
- Launch KPI gate: 95%+ calculator completion in top journeys and policy acceptance logging enabled.
- Expansion KPI gate: convert at least one regional partnership channel and sustain reliability SLO for 30 days.

### 8.B Country expansion notes
- Countries above represent launch-playbook coverage for 150+ market readiness; exact legal launch eligibility must be validated with regional counsel before activation.
- Regulatory and payment integrations should be treated as feature flags with per-country rollout controls.
- All AI responses in regulated contexts should provide transparent assumptions and educational disclaimers.

---

## Appendix B: Investor Pitch Deck Reference Outline

1. Problem: financial decisions are fragmented, opaque, and not localized globally.
2. Solution: FinanceCalc unifies calculators, explainable AI, and localized finance rules.
3. Product: web platform, AI decision workflows, dashboard, and Pro monetization.
4. Market: global consumer and SME demand for digital finance planning.
5. Competition: incumbents strong in payments or banking; weak in integrated localized decisioning.
6. Traction: active product base, multi-calculator utility, growing AI engagement.
7. Business model: subscriptions + APIs + affiliate + white-label.
8. Go-to-market: phased geography + SEO + partnerships + enterprise API channels.
9. Roadmap: 12-month regional expansion with compliance and monetization milestones.
10. Financials: Year 1-3 user and ARR projections with unit economics assumptions.
11. Team: product, engineering, compliance, and growth execution model.
12. Ask: capital for global expansion, compliance buildout, and GTM acceleration.

---

## Appendix C: 90-Day Execution Backlog (Detailed)

### Week 1
- Product: finalize week-1 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 1.
- Compliance: confirm jurisdiction requirements and policy diffs for week 1 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 1.
- Revenue: run pricing and conversion experiments; summarize learnings at week 1 close.

### Week 2
- Product: finalize week-2 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 2.
- Compliance: confirm jurisdiction requirements and policy diffs for week 2 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 2.
- Revenue: run pricing and conversion experiments; summarize learnings at week 2 close.

### Week 3
- Product: finalize week-3 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 3.
- Compliance: confirm jurisdiction requirements and policy diffs for week 3 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 3.
- Revenue: run pricing and conversion experiments; summarize learnings at week 3 close.

### Week 4
- Product: finalize week-4 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 4.
- Compliance: confirm jurisdiction requirements and policy diffs for week 4 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 4.
- Revenue: run pricing and conversion experiments; summarize learnings at week 4 close.

### Week 5
- Product: finalize week-5 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 5.
- Compliance: confirm jurisdiction requirements and policy diffs for week 5 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 5.
- Revenue: run pricing and conversion experiments; summarize learnings at week 5 close.

### Week 6
- Product: finalize week-6 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 6.
- Compliance: confirm jurisdiction requirements and policy diffs for week 6 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 6.
- Revenue: run pricing and conversion experiments; summarize learnings at week 6 close.

### Week 7
- Product: finalize week-7 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 7.
- Compliance: confirm jurisdiction requirements and policy diffs for week 7 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 7.
- Revenue: run pricing and conversion experiments; summarize learnings at week 7 close.

### Week 8
- Product: finalize week-8 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 8.
- Compliance: confirm jurisdiction requirements and policy diffs for week 8 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 8.
- Revenue: run pricing and conversion experiments; summarize learnings at week 8 close.

### Week 9
- Product: finalize week-9 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 9.
- Compliance: confirm jurisdiction requirements and policy diffs for week 9 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 9.
- Revenue: run pricing and conversion experiments; summarize learnings at week 9 close.

### Week 10
- Product: finalize week-10 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 10.
- Compliance: confirm jurisdiction requirements and policy diffs for week 10 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 10.
- Revenue: run pricing and conversion experiments; summarize learnings at week 10 close.

### Week 11
- Product: finalize week-11 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 11.
- Compliance: confirm jurisdiction requirements and policy diffs for week 11 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 11.
- Revenue: run pricing and conversion experiments; summarize learnings at week 11 close.

### Week 12
- Product: finalize week-12 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 12.
- Compliance: confirm jurisdiction requirements and policy diffs for week 12 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 12.
- Revenue: run pricing and conversion experiments; summarize learnings at week 12 close.

### Week 13
- Product: finalize week-13 scope, acceptance criteria, and launch metrics.
- Engineering: deliver prioritized platform increments and stabilization tasks for week 13.
- Compliance: confirm jurisdiction requirements and policy diffs for week 13 launch targets.
- Growth: ship localized landing pages, content tests, and paid channel experiments in week 13.
- Revenue: run pricing and conversion experiments; summarize learnings at week 13 close.

---

## Appendix D: Operational Checklists

### Launch Readiness Checklist
- [ ] Locale strings complete and QA-approved
- [ ] Currency mappings verified
- [ ] Payment methods tested in sandbox and pilot
- [ ] Privacy/consent notices translated
- [ ] Support playbooks prepared
- [ ] Analytics dashboard live with country filters

### Security Checklist
- [ ] Secrets rotation validated
- [ ] Dependency vulnerability review complete
- [ ] Role-based access confirmed
- [ ] Audit logs retained per policy
- [ ] Incident response drill completed

### Monetization Checklist
- [ ] Entitlement enforcement tested
- [ ] Trial-to-paid conversion journey validated
- [ ] Webhook retries and dunning configured
- [ ] Invoice and tax receipt templates localized
- [ ] Churn feedback loop instrumented

