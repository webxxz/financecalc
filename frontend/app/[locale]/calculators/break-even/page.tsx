import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/break-even" },
  title: "Break-Even Calculator",
  description: "Find the units and revenue needed to cover fixed costs at a given price and unit cost.",
};

export const revalidate = 3600;

const seoContent = `Break-even is the point where revenue covers every cost, so profit is zero. Below it you lose money on each period; above it each additional sale contributes to profit. It is one of the simplest ways to test a price, a product, or a new location before committing.

The calculation needs fixed costs, the price per unit, and the variable cost per unit. FinanceCalc divides fixed costs by the contribution per unit, rounds up, and shows the revenue required. Contribution margin reports how much of each sale remains after variable costs.

Keep the assumptions visible. Fixed costs may rise with volume, variable costs rarely stay flat, and discounts change the price. A break-even chart with a comfortable margin of safety is more useful than a single number, especially for seasonal businesses.`;

export default function BreakEvenPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Break-Even Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/break-even",
    description: "Calculate break-even units, revenue, and contribution margin.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Break-Even"
        description="See the sales volume needed to cover fixed costs."
        endpoint="/api/break-even"
        primaryMetric="break_even_units"
        fields={[
          { name: "fixed_costs", label: "Monthly Fixed Costs", min: 100, max: 500000, step: 100, showSlider: true },
          { name: "price_per_unit", label: "Price per Unit", min: 1, max: 5000, step: 1, showSlider: true },
          {
            name: "variable_cost_per_unit",
            label: "Variable Cost per Unit",
            min: 0,
            max: 5000,
            step: 0.5,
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
