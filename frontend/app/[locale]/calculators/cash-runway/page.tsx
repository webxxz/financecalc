import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/cash-runway" },
  title: "Cash Runway Calculator",
  description: "Estimate how many months your cash balance lasts at your current burn rate.",
};

export const revalidate = 3600;

const seoContent = `Cash runway is the number of months a business can keep operating before it runs out of money, assuming current revenue and spending. It is the single most quoted metric in early-stage finance because it tells you how much time remains to reach profitability or raise again.

FinanceCalc subtracts monthly revenue from monthly expenses to get the net burn, then divides the cash balance by that burn. If revenue already covers expenses, the business is not depleting cash and the runway is reported as sustainable.

Runway is not a forecast. Collections may be slower than invoices, expenses may spike, and funding often takes longer than expected. Many operators keep a buffer between the reported runway and the date they start raising, and recompute monthly as the burn changes.`;

export default function CashRunwayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Cash Runway Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/cash-runway",
    description: "Calculate net monthly burn and cash runway in months.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Cash Runway"
        description="Estimate how long your cash balance will last."
        endpoint="/api/cash-runway"
        primaryMetric="runway_months"
        fields={[
          { name: "cash_balance", label: "Cash Balance", min: 1000, max: 5000000, step: 1000, showSlider: true },
          {
            name: "monthly_revenue",
            label: "Monthly Revenue",
            min: 0,
            max: 1000000,
            step: 500,
            defaultValue: 0,
            showSlider: true,
          },
          {
            name: "monthly_expenses",
            label: "Monthly Expenses",
            min: 100,
            max: 1000000,
            step: 500,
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
