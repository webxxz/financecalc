import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/loan-comparison" },
  title: "Loan Comparison Calculator",
  description:
    "Compare two loan offers side by side: monthly payment, total interest, and the lifetime cost difference from FinanceCalc.",
};

export const revalidate = 3600;

const seoContent = `Two loan offers rarely differ on one number alone. One may have a lower monthly payment but a longer tenure, while another costs more each month but far less in total interest. A loan comparison calculator puts both offers on the same footing so the trade-off is visible instead of buried in paperwork.

FinanceCalc computes each loan's scheduled payment from its amount, rate, and term, then totals the interest and principal for the full life of the loan. Comparing lifetime cost rather than monthly payment alone prevents a common mistake: choosing the option that feels cheaper each month while paying more overall.

Use the comparison before accepting an offer or when refinancing. If the cheaper loan strains your monthly budget, try a longer term on the same rate and compare again. The calculator keeps the math transparent, so you can see exactly where the difference comes from before you sign.`;

export default function LoanComparisonPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Loan Comparison Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/loan-comparison",
    description:
      "Compare two loans by monthly payment, total interest, and lifetime cost with a transparent amortizing formula.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Loan Comparison"
        description="Put two loan offers side by side and find the cheaper option over the full term."
        endpoint="/api/loan-comparison"
        primaryMetric="total_cost_difference"
        fields={[
          { name: "loan_a_amount", label: "Loan A Amount", min: 1, max: 10000000, showSlider: true },
          { name: "loan_a_rate", label: "Loan A Annual Rate (%)", min: 0, max: 30, step: 0.01, showSlider: true },
          { name: "loan_a_months", label: "Loan A Tenure (Months)", min: 1, max: 480, step: 1, showSlider: true },
          { name: "loan_b_amount", label: "Loan B Amount", min: 1, max: 10000000, showSlider: true },
          { name: "loan_b_rate", label: "Loan B Annual Rate (%)", min: 0, max: 30, step: 0.01, showSlider: true },
          { name: "loan_b_months", label: "Loan B Tenure (Months)", min: 1, max: 480, step: 1, showSlider: true },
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
