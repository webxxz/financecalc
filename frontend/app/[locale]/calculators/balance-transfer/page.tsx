import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/balance-transfer" },
  title: "Balance Transfer Calculator",
  description: "Compare interest and payoff time with and without a promotional balance transfer.",
};

export const revalidate = 3600;

const seoContent = `A balance transfer moves existing debt to a card with a lower or zero promotional rate. The appeal is obvious, but the fee and the length of the promotion decide whether it actually saves money. A transfer only helps if the balance can be cleared, or substantially reduced, before the promotional rate ends.

FinanceCalc simulates both paths with the same monthly payment: staying on the current APR and transferring the balance plus fee to the promotional rate. It reports interest, payoff time, and the savings, so the trade-off is visible rather than assumed.

Watch the details: transfers often charge a percentage fee, some issuers void the promotion if you miss a payment, and purchases may be charged interest immediately. Continue paying at least the same amount after the promotion ends, because the standard rate returns.`;

export default function BalanceTransferPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Balance Transfer Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/balance-transfer",
    description: "Compare interest with and without a promotional balance transfer.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Balance Transfer"
        description="Check whether a promotional transfer beats your current rate."
        endpoint="/api/balance-transfer"
        primaryMetric="interest_saved"
        fields={[
          { name: "balance", label: "Balance to Transfer", min: 100, max: 100000, step: 100, showSlider: true },
          {
            name: "current_apr",
            label: "Current APR (%)",
            min: 0,
            max: 40,
            step: 0.1,
            defaultValue: 22,
            showSlider: true,
          },
          { name: "monthly_payment", label: "Monthly Payment", min: 10, max: 10000, step: 10, showSlider: true },
          {
            name: "transfer_fee_percent",
            label: "Transfer Fee (%)",
            min: 0,
            max: 10,
            step: 0.1,
            defaultValue: 3,
          },
          {
            name: "promo_apr",
            label: "Promotional APR (%)",
            min: 0,
            max: 30,
            step: 0.1,
            defaultValue: 0,
            showSlider: true,
          },
          {
            name: "promo_months",
            label: "Promotional Months",
            min: 1,
            max: 36,
            step: 1,
            defaultValue: 12,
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
