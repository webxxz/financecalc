import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/mortgage-affordability" },
  title: "Mortgage Affordability Calculator",
  description:
    "Estimate the home price your income can support using a debt-to-income limit, down payment, rate, and term.",
};

export const revalidate = 3600;

const seoContent = `Affordability is not the same as the largest loan a lender will approve. A comfortable housing budget leaves room for savings, emergencies, and the other costs of owning a home. The debt-to-income approach makes that trade-off explicit: housing plus existing debts should stay within a share of gross monthly income.

FinanceCalc applies your chosen debt-to-income limit to your income, subtracts current monthly debt payments, and treats the remainder as the maximum housing payment. It then discounts that payment over the loan term to estimate the maximum loan, and adds your down payment to get an affordable property price.

Lenders often use a limit near 36% to 43%, but the right figure depends on your other goals. Run the numbers at a lower limit to build a safety margin, and remember that property taxes, insurance, and maintenance sit outside principal and interest. A smaller affordable price with a comfortable payment is safer than a stretched approval.`;

export default function MortgageAffordabilityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Mortgage Affordability Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/mortgage-affordability",
    description:
      "Estimate affordable home price from income, debts, down payment, rate, term, and a debt-to-income limit.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Mortgage Affordability"
        description="Estimate the property price your income can support without stretching your budget."
        endpoint="/api/mortgage-affordability"
        primaryMetric="max_property_price"
        fields={[
          { name: "monthly_income", label: "Gross Monthly Income", min: 1, max: 10000000, showSlider: true },
          { name: "monthly_debts", label: "Other Monthly Debt Payments", min: 0, max: 1000000, step: 10, defaultValue: 0 },
          { name: "down_payment", label: "Down Payment", min: 0, max: 10000000, step: 100, defaultValue: 0 },
          {
            name: "annual_interest_rate",
            label: "Annual Interest Rate (%)",
            min: 0,
            max: 30,
            step: 0.01,
            showSlider: true,
          },
          { name: "tenure_years", label: "Loan Term (Years)", min: 1, max: 40, step: 1, showSlider: true },
          {
            name: "max_dti_percent",
            label: "Max Debt-to-Income (%)",
            min: 10,
            max: 60,
            step: 1,
            defaultValue: 36,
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
