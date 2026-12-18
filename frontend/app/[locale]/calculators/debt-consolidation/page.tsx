import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/debt-consolidation" },
  title: "Debt Consolidation Calculator",
  description: "Compare a single consolidation loan against your current debt payments and interest.",
};

export const revalidate = 3600;

const seoContent = `Debt consolidation replaces several balances with one loan, ideally at a lower rate. The monthly payment usually falls, but a lower payment can hide a longer term and more total interest. The right question is not only whether the payment is smaller, but whether the total cost is lower.

FinanceCalc estimates the consolidated loan after any origination fee, calculates its payment and total interest, then simulates your current debt at its average rate with your current payment. The difference in interest and monthly cash flow shows what the consolidation actually buys.

Consolidation works best when the new rate is meaningfully lower and you stop adding new debt. A longer term can erase the rate benefit, and secured loans put collateral at risk. Compare the total interest figure, not just the monthly payment, before committing.`;

export default function DebtConsolidationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Debt Consolidation Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/debt-consolidation",
    description: "Compare a consolidation loan payment and interest with current debt.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Debt Consolidation"
        description="See what a single loan changes in payment and total interest."
        endpoint="/api/debt-consolidation"
        primaryMetric="interest_saved"
        fields={[
          { name: "total_debt", label: "Total Debt", min: 100, max: 300000, step: 100, showSlider: true },
          {
            name: "current_avg_apr",
            label: "Current Average APR (%)",
            min: 0,
            max: 40,
            step: 0.1,
            defaultValue: 22,
            showSlider: true,
          },
          {
            name: "current_monthly_payment",
            label: "Current Monthly Payment",
            min: 10,
            max: 20000,
            step: 10,
            showSlider: true,
          },
          {
            name: "consolidation_apr",
            label: "Consolidation APR (%)",
            min: 0,
            max: 40,
            step: 0.1,
            defaultValue: 12,
            showSlider: true,
          },
          {
            name: "consolidation_term_months",
            label: "Consolidation Term (Months)",
            min: 6,
            max: 120,
            step: 1,
            defaultValue: 36,
            showSlider: true,
          },
          {
            name: "origination_fee_percent",
            label: "Origination Fee (%)",
            min: 0,
            max: 10,
            step: 0.1,
            defaultValue: 0,
          },
        ]}
      />

      <article className="prose">
        {seoContent.split("\n\n").map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
