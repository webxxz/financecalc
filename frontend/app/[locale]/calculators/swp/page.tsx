import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/swp" },
  title: "Systematic Withdrawal Plan (SWP) Calculator",
  description: "See how long a corpus lasts under a fixed monthly withdrawal and a steady return.",
};

export const revalidate = 3600;

const seoContent = `A systematic withdrawal plan turns a lump sum into a monthly income stream while the remaining balance stays invested. The central risk is sequence: withdrawing too much early can exhaust the corpus even when the average return looks adequate. A projection makes that trade-off visible before you commit.

FinanceCalc grows the balance at the chosen annual return, subtracts the fixed monthly withdrawal, and records when the money runs out. It reports the months sustained, the final balance, total withdrawals, and interest earned. If the balance is still positive at the end of the term, the plan survives the horizon; if it hits zero early, the withdrawal rate is too high for the assumptions.

Real returns vary from year to year, so stress-test the plan with a lower return. Keeping withdrawals below the expected return preserves the corpus, while a rising withdrawal schedule adds inflation pressure. Review the plan annually and adjust the amount rather than relying on a single optimistic projection.`;

export default function SWPPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc SWP Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/swp",
    description: "Project how long a corpus lasts under systematic monthly withdrawals.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Systematic Withdrawal (SWP)"
        description="Project a monthly income stream and see when the corpus runs out."
        endpoint="/api/swp"
        primaryMetric="months_sustained"
        fields={[
          { name: "initial_corpus", label: "Initial Corpus", min: 1, max: 100000000, showSlider: true },
          {
            name: "annual_return_rate",
            label: "Expected Annual Return (%)",
            min: 0,
            max: 20,
            step: 0.1,
            showSlider: true,
          },
          { name: "monthly_withdrawal", label: "Monthly Withdrawal", min: 1, max: 1000000, showSlider: true },
          { name: "years", label: "Projection Horizon (Years)", min: 1, max: 50, step: 1, showSlider: true },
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
