import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/savings-goal" },
  title: "Savings Goal Calculator",
  description: "Find the monthly contribution needed to reach a savings target by a chosen date.",
};

export const revalidate = 3600;

const seoContent = `A savings goal is easier to commit to once it becomes a monthly number. The contribution depends on the target, what you have already saved, the time available, and the return you expect along the way.

FinanceCalc grows your current savings at the chosen annual rate, then solves for the monthly contribution that closes the remaining gap. It reports the total you will contribute, the interest earned, and how much your existing savings will grow to on their own. That split shows how much of the goal comes from discipline versus compounding.

Short goals should use cautious return assumptions, because a market dip close to the deadline can derail the plan. Longer goals can tolerate more growth but still need regular review. Round the monthly amount up so the goal is met slightly early rather than exactly on time.`;

export default function SavingsGoalPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Savings Goal Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/savings-goal",
    description: "Calculate the monthly saving needed to reach a goal by a target date.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Savings Goal"
        description="Turn a target into a monthly amount you can act on."
        endpoint="/api/savings-goal"
        primaryMetric="monthly_contribution"
        fields={[
          { name: "goal_amount", label: "Goal Amount", min: 100, max: 1000000, step: 100, showSlider: true },
          {
            name: "current_savings",
            label: "Current Savings",
            min: 0,
            max: 1000000,
            step: 100,
            defaultValue: 0,
          },
          {
            name: "annual_return_rate",
            label: "Annual Return (%)",
            min: 0,
            max: 20,
            step: 0.1,
            defaultValue: 6,
            showSlider: true,
          },
          { name: "years", label: "Years to Goal", min: 0.5, max: 40, step: 0.5, defaultValue: 5, showSlider: true },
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
