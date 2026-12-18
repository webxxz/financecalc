import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/rent-vs-buy" },
  title: "Rent vs Buy Calculator",
  description: "Compare the net cost of renting and owning a home over the years you plan to stay.",
};

export const revalidate = 3600;

const seoContent = `Renting and buying are not just different monthly payments; they are different balance sheets. Buying ties up a down payment, adds taxes and maintenance, and builds equity slowly through principal and appreciation. Renting is simpler but builds no equity and rises with the market.

FinanceCalc charges the mortgage, property costs, and down payment against the projected home value and remaining loan balance to get a net cost of buying, then compares it with rent that grows each year. The cheaper option depends heavily on how long you stay, because buying costs are front-loaded.

The comparison is deliberately narrow. It ignores investment returns on the down payment, purchase taxes, selling costs, and the value of flexibility. Use it to see which assumptions drive the answer, then adjust the horizon and growth rates to match your own plans.`;

export default function RentVsBuyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Rent vs Buy Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/rent-vs-buy",
    description: "Compare the net cost of renting and buying a home over time.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Rent vs Buy"
        description="Weigh the net cost of owning against the rent you would pay."
        endpoint="/api/rent-vs-buy"
        primaryMetric="net_cost_of_buying"
        fields={[
          { name: "home_price", label: "Home Price", min: 10000, max: 2000000, step: 1000, showSlider: true },
          { name: "down_payment", label: "Down Payment", min: 0, max: 1000000, step: 1000, defaultValue: 0 },
          {
            name: "annual_mortgage_rate",
            label: "Mortgage Rate (%)",
            min: 0,
            max: 20,
            step: 0.1,
            defaultValue: 6.5,
            showSlider: true,
          },
          { name: "tenure_years", label: "Loan Tenure (Years)", min: 1, max: 40, step: 1, defaultValue: 30 },
          { name: "monthly_rent", label: "Monthly Rent", min: 1, max: 10000, step: 10, showSlider: true },
          {
            name: "rent_growth_rate",
            label: "Rent Growth (%)",
            min: 0,
            max: 15,
            step: 0.1,
            defaultValue: 3,
          },
          {
            name: "home_appreciation_rate",
            label: "Home Appreciation (%)",
            min: -5,
            max: 15,
            step: 0.1,
            defaultValue: 3,
            showSlider: true,
          },
          { name: "years_to_stay", label: "Years You Stay", min: 1, max: 30, step: 1, defaultValue: 7, showSlider: true },
          {
            name: "annual_property_costs_rate",
            label: "Property Costs (% of Price / Year)",
            min: 0,
            max: 10,
            step: 0.1,
            defaultValue: 2,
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
