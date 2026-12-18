import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/dscr" },
  title: "DSCR Calculator (Debt Service Coverage Ratio)",
  description: "Calculate DSCR from operating income and annual debt service, with a lender-style band.",
};

export const revalidate = 3600;

const seoContent = `The debt service coverage ratio compares the income a property or business generates with the payments owed on its debt. It answers a lender's central question: if income dips, can the borrower still cover principal and interest?

FinanceCalc divides net operating income by annual debt service, then reports the monthly debt payment and the surplus or shortfall. Ratios of 1.25 and above are commonly treated as strong; below 1.0 means income does not cover the debt.

Lenders calculate DSCR in slightly different ways, sometimes using a stressed interest rate or excluding certain income. Commercial loans may set a minimum around 1.25, while some programs accept lower. Confirm the lender's definition before relying on a specific number.`;

export default function DscrPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc DSCR Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/dscr",
    description: "Calculate debt service coverage ratio from operating income and debt payments.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Debt Service Coverage (DSCR)"
        description="Check whether operating income covers annual loan payments."
        endpoint="/api/dscr"
        primaryMetric="dscr"
        fields={[
          {
            name: "net_operating_income",
            label: "Annual Net Operating Income",
            min: 0,
            max: 5000000,
            step: 1000,
            showSlider: true,
          },
          {
            name: "annual_debt_service",
            label: "Annual Debt Service",
            min: 100,
            max: 2000000,
            step: 1000,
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
