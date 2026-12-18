import type { Metadata } from "next";

import CalculatorUI from "@/components/CalculatorUI";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/extra-payment" },
  title: "Extra Payment Payoff Calculator",
  description:
    "See how an extra monthly payment shortens your loan, reduces total interest, and moves up the payoff date.",
};

export const revalidate = 3600;

const seoContent = `An extra payment is one of the simplest ways to reduce the cost of a loan. Because the scheduled payment stays the same, every additional amount you pay goes directly to the outstanding balance. A smaller balance then accrues less interest the following month, and that saving compounds until the loan is fully repaid.

The FinanceCalc extra payment calculator simulates the loan month by month, first at the scheduled payment and then with your extra amount added. It reports how many months you save, how much interest you avoid, and the new payoff total. The comparison makes clear that the benefit comes mostly from time: the earlier extra payments arrive, the more interest they prevent.

Results depend on the loan having no prepayment penalty. If your lender charges one, add it to your planning before committing. Even a modest extra amount, applied consistently, can take years off a long mortgage or loan and free up cash for savings sooner.`;

export default function ExtraPaymentPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "FinanceCalc Extra Payment Payoff Calculator",
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    url: "https://www.financecalc.tech/calculators/extra-payment",
    description:
      "Calculate months saved and interest avoided by adding an extra monthly payment to a loan.",
  };

  return (
    <div className="space-y-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <CalculatorUI
        title="Extra Payment Payoff"
        description="Add an extra amount each month and see the loan close earlier with less interest."
        endpoint="/api/extra-payment"
        primaryMetric="interest_saved"
        fields={[
          { name: "principal", label: "Loan Amount", min: 1, max: 10000000, showSlider: true },
          {
            name: "annual_interest_rate",
            label: "Annual Interest Rate (%)",
            min: 0,
            max: 30,
            step: 0.01,
            showSlider: true,
          },
          { name: "tenure_months", label: "Tenure (Months)", min: 1, max: 480, step: 1, showSlider: true },
          {
            name: "extra_monthly_payment",
            label: "Extra Monthly Payment",
            min: 0,
            max: 1000000,
            step: 50,
            defaultValue: 100,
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
