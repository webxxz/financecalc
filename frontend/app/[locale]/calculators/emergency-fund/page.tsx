import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/emergency-fund" },
  title: "Emergency Fund Calculator",
  description: "Set an emergency fund target, see your coverage in months, and find the remaining gap.",
};

export const revalidate = 3600;

const seoContent = `An emergency fund is money set aside for the events that are not in the budget: a job loss, a medical bill, a major repair. Its size is usually expressed in months of expenses rather than a fixed amount, because the right number depends on how much you spend each month.

FinanceCalc multiplies your monthly expenses by your chosen months of cover, compares the target with what you have saved, and shows how many months your current savings would actually last. That coverage figure is often more motivating than the gap itself.

Three to six months is a common starting range. Households with a single income, variable freelance work, or dependants often aim higher. Keep the money in a liquid, low-risk account, and refill it after use before increasing other investments.`;

export default function EmergencyFundPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Emergency Fund Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/emergency-fund",
    description: "Calculate an emergency fund target and how many months your savings cover.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Emergency Fund"
        description="Size the cushion and see how long it would last."
        endpoint="/api/emergency-fund"
        primaryMetric="target_fund"
        fields={[
          { name: "monthly_expenses", label: "Monthly Expenses", min: 1, max: 100000, step: 10, showSlider: true },
          {
            name: "months_of_cover",
            label: "Months of Cover",
            min: 1,
            max: 24,
            step: 1,
            defaultValue: 6,
            showSlider: true,
          },
          {
            name: "current_savings",
            label: "Current Emergency Savings",
            min: 0,
            max: 1000000,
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
