import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/retirement-corpus" },
  title: "Retirement Corpus Calculator",
  description: "Estimate the retirement nest egg needed to fund your expenses after inflation.",
};

export const revalidate = 3600;

const seoContent = `A retirement corpus is the lump sum that must cover your spending once a salary stops. The right target depends on three moving parts: how much you spend today, how much inflation raises that spending, and how much you can safely withdraw each year without exhausting the money.

FinanceCalc inflates your current monthly expenses to the retirement date, converts the result into an annual requirement, and divides by a safe withdrawal rate. It then compares the target with your current savings to show the funding gap. The inflation step is what makes the target realistic; ignoring it is the most common planning error.

Treat the gap as a starting point rather than a verdict. Regular contributions, a later retirement date, or a lower withdrawal rate all change the answer. Revisit the calculation after any major change in income, expenses, or investment performance, and keep a margin for healthcare and unexpected costs.`;

export default function RetirementCorpusPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Retirement Corpus Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/retirement-corpus",
    description: "Estimate the inflation-adjusted retirement corpus and funding gap.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Retirement Corpus"
        description="Size the nest egg your future expenses require, after inflation."
        endpoint="/api/retirement-corpus"
        primaryMetric="required_corpus"
        fields={[
          {
            name: "current_monthly_expenses",
            label: "Current Monthly Expenses",
            min: 1,
            max: 1000000,
            showSlider: true,
          },
          {
            name: "annual_inflation_rate",
            label: "Annual Inflation (%)",
            min: 0,
            max: 15,
            step: 0.1,
            showSlider: true,
          },
          { name: "years_to_retirement", label: "Years to Retirement", min: 1, max: 50, step: 1, showSlider: true },
          {
            name: "safe_withdrawal_rate",
            label: "Safe Withdrawal Rate (%)",
            min: 1,
            max: 10,
            step: 0.1,
            defaultValue: 4,
          },
          { name: "current_savings", label: "Current Savings", min: 0, max: 100000000, step: 100, defaultValue: 0 },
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
