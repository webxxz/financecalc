import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/dividend-reinvestment" },
  title: "Dividend Reinvestment Calculator",
  description: "Project portfolio growth when dividends are reinvested and both dividends and prices grow.",
};

export const revalidate = 3600;

const seoContent = `Dividend reinvestment means using cash payouts to buy more shares instead of spending them. Each reinvested dividend increases the share count, so the next payout is calculated on a larger base. Over long periods this feedback loop can contribute more to total return than the headline yield suggests.

FinanceCalc starts with your investment and dividend yield, then compounds yearly. Dividends are added back to the portfolio, the yield can grow, and the price can rise or fall. The projection separates total dividends from final value so you can see how much of the outcome came from income rather than price movement.

The result is only as good as its assumptions. Dividend cuts, flat prices, and taxes all reduce the compounding effect. Use conservative inputs when planning, and remember that reinvestment is most powerful over long horizons where small differences in yield and growth have time to compound.`;

export default function DividendReinvestmentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Dividend Reinvestment Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/dividend-reinvestment",
    description: "Project dividend reinvestment growth with dividend and price growth assumptions.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Dividend Reinvestment"
        description="See how reinvested dividends compound a portfolio over time."
        endpoint="/api/dividend-reinvestment"
        primaryMetric="final_value"
        fields={[
          { name: "initial_investment", label: "Initial Investment", min: 1, max: 10000000, showSlider: true },
          {
            name: "annual_dividend_yield",
            label: "Dividend Yield (%)",
            min: 0,
            max: 15,
            step: 0.1,
            showSlider: true,
          },
          {
            name: "annual_dividend_growth_rate",
            label: "Dividend Growth (%)",
            min: 0,
            max: 15,
            step: 0.1,
            defaultValue: 0,
          },
          {
            name: "annual_price_growth_rate",
            label: "Price Growth (%)",
            min: -20,
            max: 30,
            step: 0.1,
            defaultValue: 0,
            showSlider: true,
          },
          { name: "years", label: "Years", min: 1, max: 40, step: 1, showSlider: true },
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
