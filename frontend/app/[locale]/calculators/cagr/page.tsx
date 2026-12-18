import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/cagr" },
  title: "CAGR Calculator",
  description: "Calculate the compound annual growth rate between a starting and ending investment value.",
};

export const revalidate = 3600;

const seoContent = `Compound annual growth rate, or CAGR, converts a total return over several years into one steady yearly rate. It answers a simple question: what annual rate would turn the starting value into the ending value if growth had been perfectly even? That makes investments with different holding periods comparable.

FinanceCalc divides the final value by the initial value, takes the root of the number of years, and subtracts one. The result is a geometric average, not a simple average, so it accounts for compounding. A fund that rises 50% then falls 50% has a negative CAGR despite an average yearly move of zero.

CAGR does not show volatility, contributions, or withdrawals. Pair it with annual returns when risk matters, and use it alongside ROI for a full picture. It is most useful for comparing long-term performance on a like-for-like basis.`;

export default function CAGRPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc CAGR Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/cagr",
    description: "Calculate compound annual growth rate from initial value, final value, and years.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="CAGR Calculator"
        description="Find the smoothed annual growth rate between two values over time."
        endpoint="/api/cagr"
        primaryMetric="cagr_percent"
        fields={[
          { name: "initial_value", label: "Initial Value", min: 1, max: 10000000, showSlider: true },
          { name: "final_value", label: "Final Value", min: 1, max: 100000000, showSlider: true },
          { name: "years", label: "Years Held", min: 0.5, max: 50, step: 0.5, showSlider: true },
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
