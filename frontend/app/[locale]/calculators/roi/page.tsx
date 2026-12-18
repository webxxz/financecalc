import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/roi" },
  title: "ROI Calculator",
  description: "Measure net profit and percentage return on an investment, including income received.",
};

export const revalidate = 3600;

const seoContent = `Return on investment compares what you made with what you put in. It is deliberately simple: subtract the initial investment from the final value, add any income received along the way, and divide by the initial amount. The result is a percentage that is easy to compare across opportunities.

The calculator reports the total value, the net profit, and the ROI percentage. Adding income separately keeps the math honest for assets that pay out while you hold them, such as dividends, rent, or interest. It also highlights why fees matter: a return that looks healthy before costs can shrink quickly once they are included.

ROI ignores time. A 30% return over one year and a 30% return over ten years are very different outcomes, so use CAGR whenever holding periods differ. For a quick sanity check on a single deal, ROI remains the clearest first number.`;

export default function ROIPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc ROI Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/roi",
    description: "Calculate net profit and ROI percentage from initial investment, final value, and income.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="ROI Calculator"
        description="Turn an investment's cost and outcome into a clear percentage return."
        endpoint="/api/roi"
        primaryMetric="roi_percent"
        fields={[
          { name: "initial_investment", label: "Initial Investment", min: 1, max: 10000000, showSlider: true },
          { name: "final_value", label: "Final Value", min: 0, max: 100000000, showSlider: true },
          {
            name: "additional_income",
            label: "Income Received",
            min: 0,
            max: 10000000,
            step: 10,
            defaultValue: 0,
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
