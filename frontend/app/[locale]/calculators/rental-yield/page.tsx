import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/rental-yield" },
  title: "Rental Yield Calculator",
  description: "Calculate gross and net rental yield after vacancy and operating expenses.",
};

export const revalidate = 3600;

const seoContent = `Rental yield measures the income a property produces relative to its price. Gross yield uses the headline rent, while net yield subtracts vacancy and operating expenses. The gap between the two is often larger than new landlords expect.

FinanceCalc converts monthly rent into annual income, applies your vacancy assumption, and divides by the purchase price. It then subtracts operating expenses to produce net operating income and a net yield. The payback period shows how many years of net income the price represents.

Yield is only one slice of the return. Appreciation, financing costs, taxes, and capital expenditure all affect the outcome, and a high yield can signal higher risk. Compare the net figure with local benchmarks and stress-test it with a higher vacancy rate before committing.`;

export default function RentalYieldPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Rental Yield Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/rental-yield",
    description: "Calculate gross and net rental yield from rent, price, vacancy, and expenses.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Rental Yield"
        description="See the gross and net income return on a property."
        endpoint="/api/rental-yield"
        primaryMetric="net_yield_percent"
        fields={[
          { name: "property_price", label: "Property Price", min: 10000, max: 2000000, step: 1000, showSlider: true },
          { name: "monthly_rent", label: "Monthly Rent", min: 1, max: 20000, step: 10, showSlider: true },
          { name: "annual_expenses", label: "Annual Expenses", min: 0, max: 200000, step: 100, defaultValue: 0 },
          {
            name: "vacancy_rate",
            label: "Vacancy (%)",
            min: 0,
            max: 30,
            step: 0.5,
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
