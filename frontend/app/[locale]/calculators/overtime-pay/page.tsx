import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/overtime-pay" },
  title: "Overtime Pay Calculator",
  description: "Calculate regular pay, overtime pay, and total weekly and annual compensation.",
};

export const revalidate = 3600;

const seoContent = `Overtime pay rewards hours beyond the regular schedule at a higher rate, commonly 1.5x in many countries. The gross weekly figure is straightforward once you separate regular hours from overtime hours, but the annual impact is easy to underestimate.

FinanceCalc multiplies your base rate by the overtime multiplier, prices the regular and overtime blocks separately, and annualises both. That split makes it clear how much of your income depends on extra hours, which matters when overtime is seasonal or uncertain.

Overtime is typically taxed as ordinary income, and some employers apply different rules to weekends, nights, or public holidays. Confirm the multiplier and eligibility in your contract or local labour rules, then use the projection as a planning estimate rather than a payroll guarantee.`;

export default function OvertimePayPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Overtime Pay Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/overtime-pay",
    description: "Calculate regular and overtime pay by week and by year.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Overtime Pay"
        description="Price regular hours and overtime hours separately."
        endpoint="/api/overtime-pay"
        primaryMetric="total_weekly_pay"
        fields={[
          { name: "base_hourly_rate", label: "Base Hourly Rate", min: 1, max: 1000, step: 0.5, showSlider: true },
          { name: "regular_hours", label: "Regular Hours / Week", min: 0, max: 80, step: 1, defaultValue: 40, showSlider: true },
          { name: "overtime_hours", label: "Overtime Hours / Week", min: 0, max: 60, step: 1, defaultValue: 5, showSlider: true },
          {
            name: "overtime_multiplier",
            label: "Overtime Multiplier",
            min: 1,
            max: 5,
            step: 0.25,
            defaultValue: 1.5,
          },
          { name: "weeks_per_year", label: "Weeks per Year", min: 1, max: 52, step: 1, defaultValue: 52 },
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
