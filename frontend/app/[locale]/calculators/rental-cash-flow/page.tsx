import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/rental-cash-flow" },
  title: "Rental Cash Flow Calculator",
  description: "Calculate monthly rental cash flow after vacancy, operating costs, and the mortgage.",
};

export const revalidate = 3600;

const seoContent = `Cash flow is what is left after a rental property pays its bills. It is distinct from yield: a property can show a decent yield and still lose money each month once the mortgage is included. Investors who skip this step are often surprised by the gap between gross rent and cash in hand.

FinanceCalc applies a vacancy allowance to gross rent, subtracts operating expenses and the mortgage payment, and annualises the result. It also reports the expense ratio so you can see how much of the rent is consumed before any profit.

Negative cash flow is not automatically a bad deal if appreciation or principal repayment compensates, but it must be affordable. Include a reserve for repairs and vacancies, and remember that taxes and larger capital works are not part of this simple monthly picture.`;

export default function RentalCashFlowPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Rental Cash Flow Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/rental-cash-flow",
    description: "Calculate net monthly and annual rental cash flow.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Rental Cash Flow"
        description="Track what the rent actually leaves in your pocket each month."
        endpoint="/api/rental-cash-flow"
        primaryMetric="net_monthly_cash_flow"
        fields={[
          { name: "monthly_rent", label: "Monthly Rent", min: 1, max: 20000, step: 10, showSlider: true },
          {
            name: "vacancy_rate",
            label: "Vacancy (%)",
            min: 0,
            max: 30,
            step: 0.5,
            defaultValue: 5,
            showSlider: true,
          },
          {
            name: "monthly_operating_expenses",
            label: "Monthly Operating Expenses",
            min: 0,
            max: 50000,
            step: 10,
            defaultValue: 0,
          },
          { name: "monthly_mortgage", label: "Monthly Mortgage", min: 0, max: 50000, step: 10, defaultValue: 0 },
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
