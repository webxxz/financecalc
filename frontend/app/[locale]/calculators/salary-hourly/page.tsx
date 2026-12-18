import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/salary-hourly" },
  title: "Salary to Hourly Calculator",
  description: "Convert an annual salary into an hourly, daily, weekly, and monthly rate.",
};

export const revalidate = 3600;

const seoContent = `An annual salary is hard to compare with an hourly contract because the units differ. Converting the salary into an hourly rate puts both offers on the same scale, and it also reveals what an hour of your time is actually earning.

FinanceCalc divides the annual salary by the hours worked in a year, then derives the daily, weekly, and monthly figures. You can adjust the weekly hours to reflect the real workload rather than the nominal one. Someone paid for 40 hours but working 50 has a noticeably lower effective rate.

The result is a gross figure. Taxes, unpaid leave, commuting, and benefits all change the comparison, so treat it as a starting point. It is still the fastest way to sanity-check a salary against a day rate or a freelance quote.`;

export default function SalaryHourlyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Salary to Hourly Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/salary-hourly",
    description: "Convert annual salary into hourly, daily, weekly, and monthly pay.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Salary to Hourly"
        description="Turn an annual salary into the hourly rate behind it."
        endpoint="/api/salary-hourly"
        primaryMetric="hourly_rate"
        fields={[
          { name: "annual_salary", label: "Annual Salary", min: 1000, max: 1000000, step: 1000, showSlider: true },
          {
            name: "hours_per_week",
            label: "Hours per Week",
            min: 1,
            max: 100,
            step: 1,
            defaultValue: 40,
            showSlider: true,
          },
          {
            name: "weeks_per_year",
            label: "Weeks per Year",
            min: 1,
            max: 52,
            step: 1,
            defaultValue: 52,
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
