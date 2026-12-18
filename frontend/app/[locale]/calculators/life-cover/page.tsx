import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/life-cover" },
  title: "Life Cover Calculator",
  description: "Estimate life insurance coverage from income replacement, debts, obligations, and existing resources.",
};

export const revalidate = 3600;

const seoContent = `Life cover is meant to replace the income and settle the obligations that others depend on. A common approach is to multiply annual income by a number of years, add debts and future costs such as education, then subtract savings and any existing cover.

FinanceCalc uses that structure and reports the income replacement, total obligations, existing resources, and the gap. The result is a starting estimate, not a recommendation to buy a specific policy.

Coverage needs change with a mortgage, a new child, a career change, or shrinking debts. Some households need less because a partner earns, and some need more because of a business or dependants with long-term needs. Revisit the figure every few years and read the policy terms, exclusions, and payout structure before deciding.`;

export default function LifeCoverPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Life Cover Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/life-cover",
    description: "Estimate life insurance coverage needs from income, debt, and resources.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Life Cover"
        description="Estimate how much cover your household would need."
        endpoint="/api/life-cover"
        primaryMetric="coverage_gap"
        fields={[
          { name: "annual_income", label: "Annual Income", min: 1000, max: 1000000, step: 1000, showSlider: true },
          {
            name: "years_of_income",
            label: "Years of Income to Replace",
            min: 1,
            max: 30,
            step: 1,
            defaultValue: 10,
            showSlider: true,
          },
          {
            name: "outstanding_debt",
            label: "Outstanding Debt",
            min: 0,
            max: 2000000,
            step: 1000,
            defaultValue: 0,
            showSlider: true,
          },
          {
            name: "future_obligations",
            label: "Future Obligations",
            min: 0,
            max: 2000000,
            step: 1000,
            defaultValue: 0,
            showSlider: true,
          },
          {
            name: "existing_savings",
            label: "Existing Savings",
            min: 0,
            max: 2000000,
            step: 1000,
            defaultValue: 0,
            showSlider: true,
          },
          {
            name: "existing_cover",
            label: "Existing Life Cover",
            min: 0,
            max: 2000000,
            step: 1000,
            defaultValue: 0,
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
