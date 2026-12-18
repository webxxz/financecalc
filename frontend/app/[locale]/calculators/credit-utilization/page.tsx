import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/credit-utilization" },
  title: "Credit Utilization Calculator",
  description: "Calculate your credit utilization ratio and the balance reduction needed to hit a target.",
};

export const revalidate = 3600;

const seoContent = `Credit utilization is the share of your available revolving credit that you are actually using. It is one of the more influential inputs in many credit-scoring models, and unlike payment history it can be improved within a billing cycle by paying down balances.

FinanceCalc divides your total balances by your total credit limits, then shows the balance you would need to reach a target utilization. It also reports available credit and labels the current level from low to very high. Both per-card and overall utilization matter, so a single near-limit card can hurt even if the total looks healthy.

Payments usually reach issuers on the statement date, and reported balances may lag. Closing a card raises utilization by shrinking the limit, so keep older accounts open where practical. Use the target as a planning goal, not a guarantee of any score change.`;

export default function CreditUtilizationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Credit Utilization Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/credit-utilization",
    description: "Calculate credit utilization and the payoff needed to reach a target ratio.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Credit Utilization"
        description="See how much of your limit is in use and what to pay down."
        endpoint="/api/credit-utilization"
        primaryMetric="current_utilization_percent"
        fields={[
          {
            name: "total_credit_limit",
            label: "Total Credit Limit",
            min: 100,
            max: 200000,
            step: 100,
            showSlider: true,
          },
          { name: "total_balance", label: "Total Balance", min: 0, max: 200000, step: 10, showSlider: true },
          {
            name: "target_utilization",
            label: "Target Utilization (%)",
            min: 0,
            max: 100,
            step: 1,
            defaultValue: 30,
            showSlider: true,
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
