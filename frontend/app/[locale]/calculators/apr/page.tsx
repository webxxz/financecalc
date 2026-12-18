import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/apr" },
  title: "APR Calculator",
  description:
    "Find the true annual percentage rate of a loan by including upfront fees in the cost of borrowing.",
};

export const revalidate = 3600;

const seoContent = `The interest rate advertised on a loan is not always the rate you actually pay. Upfront fees, arrangement charges, and other costs are deducted from what you receive while you still repay the full principal. The annual percentage rate, or APR, folds those charges into a single comparable figure.

FinanceCalc takes the loan amount, the nominal rate, the term, and any upfront fees. It computes the scheduled payment on the full principal, then solves for the monthly discount rate that makes the present value of those payments equal the cash you actually receive. Annualising that rate gives the APR. When fees are zero, the APR matches the nominal rate.

APR is most useful for comparing offers with different fee structures. A loan with a lower headline rate but large fees can carry a higher APR than a slightly costlier loan with no fees. Use the fee impact figure to see how much of the true cost comes from charges rather than interest.`;

export default function APRPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc APR Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/apr",
    description: "Calculate the true annual percentage rate of a loan including upfront fees.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="APR Calculator"
        description="Include fees in the cost of borrowing and compare offers on a like-for-like basis."
        endpoint="/api/apr"
        primaryMetric="apr_percent"
        fields={[
          { name: "loan_amount", label: "Loan Amount", min: 1, max: 10000000, showSlider: true },
          {
            name: "annual_interest_rate",
            label: "Nominal Annual Rate (%)",
            min: 0,
            max: 30,
            step: 0.01,
            showSlider: true,
          },
          { name: "tenure_months", label: "Tenure (Months)", min: 1, max: 480, step: 1, showSlider: true },
          { name: "upfront_fees", label: "Upfront Fees", min: 0, max: 1000000, step: 10, defaultValue: 0 },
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
