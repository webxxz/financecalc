import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/freelance-rate" },
  title: "Freelance Rate Calculator",
  description: "Find the hourly rate that covers business expenses and your target annual income.",
};

export const revalidate = 3600;

const seoContent = `A freelance rate has to fund more than your salary. It must also pay for software, equipment, insurance, taxes paid as a business, and the unpaid time spent on sales, admin, and holidays. Pricing as though you were an employee is the fastest route to underpricing.

FinanceCalc adds your business expenses to your target income, divides by the billable hours you can realistically sell, and returns an hourly and daily rate. The effective take-home rate shows what you keep after costs, which is usually the more honest number to compare with a salary.

The assumptions matter more than the arithmetic. Fewer billable hours, more holiday, or higher expenses all push the rate up. Review the rate when your costs change, and keep a buffer for slow months rather than pricing at the exact break-even line.`;

export default function FreelanceRatePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Freelance Rate Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/freelance-rate",
    description: "Calculate the freelance hourly and daily rate that meets income and expense targets.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Freelance Rate"
        description="Set an hourly rate that funds costs and the income you want."
        endpoint="/api/freelance-rate"
        primaryMetric="hourly_rate"
        fields={[
          {
            name: "target_annual_income",
            label: "Target Annual Income",
            min: 1000,
            max: 1000000,
            step: 1000,
            showSlider: true,
          },
          {
            name: "billable_hours_per_week",
            label: "Billable Hours / Week",
            min: 1,
            max: 60,
            step: 1,
            defaultValue: 25,
            showSlider: true,
          },
          {
            name: "weeks_per_year",
            label: "Weeks Worked / Year",
            min: 1,
            max: 52,
            step: 1,
            defaultValue: 48,
          },
          {
            name: "annual_business_expenses",
            label: "Annual Business Expenses",
            min: 0,
            max: 500000,
            step: 100,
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
