import { Link } from "@/i18n/navigation";
import type { Metadata } from "next";
import ProPageTracker from "@/components/ProPageTracker";
import { CALCULATOR_COUNT } from "@/lib/calculators";

export const metadata: Metadata = {
  alternates: { canonical: "/pro" },
  title: "FinanceCalc Pro — Unlimited AI Financial Advice",
  description:
    "Upgrade to FinanceCalc Pro for unlimited AI queries, saved goals, PDF reports, and priority support.",
};

const FREE_FEATURES = [
  `All ${CALCULATOR_COUNT} calculators, unlimited`,
  "5 AI decision queries per day",
  "10 scenario analyses per day",
  "Charts and full results",
  "Share via link, WhatsApp, TXT",
];

const FREE_MISSING = ["Saved goals and history", "PDF report export", "Priority AI responses"];

const PRO_FEATURES = [
  "Everything in Free",
  "Unlimited AI decision queries",
  "Unlimited scenario analyses",
  "Save and track financial goals",
  "Export any result as PDF",
  "Decision history",
  "Priority AI with deeper analysis",
  "Early access to new features",
];

const COMPARISON: Array<[string, string, string]> = [
  ["All calculators", String(CALCULATOR_COUNT), String(CALCULATOR_COUNT)],
  ["AI queries per day", "5", "Unlimited"],
  ["Scenario analyses per day", "10", "Unlimited"],
  ["Save calculations", "—", "Included"],
  ["Goal tracker", "—", "Included"],
  ["PDF export", "—", "Included"],
  ["Decision history", "—", "Included"],
  ["Priority AI", "—", "Included"],
];

const FAQ = [
  {
    q: "Can I cancel anytime?",
    a: "Yes. Cancel from your account settings anytime. You keep Pro access until the end of your billing period.",
  },
  {
    q: "What payment methods are accepted?",
    a: "UPI, debit card, credit card, and net banking via Razorpay. All payments are secure and encrypted.",
  },
  {
    q: "Is my financial data stored securely?",
    a: "Yes. All data is encrypted at rest and in transit. We never sell or share your financial information.",
  },
  {
    q: "Do you offer a free trial?",
    a: "The free tier is permanently free with generous limits. Pro is for users who use the platform regularly.",
  },
];

export default function ProPage() {
  return (
    <div className="space-y-16">
      <ProPageTracker />

      <header className="mx-auto max-w-2xl text-center">
        <p className="eyebrow justify-center">FinanceCalc Pro</p>
        <h1 className="display mt-4 text-[clamp(2.5rem,5vw,4rem)]">
          Unlimited financial <em className="font-normal italic text-accent">intelligence.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[1.0625rem] leading-relaxed text-content-secondary">
          The free plan gives you the tools. Pro removes the limits and adds the records, exports, and depth of analysis
          you need to actually act.
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="card flex flex-col p-6 md:p-7">
          <p className="eyebrow">Free</p>
          <p className="mt-3 font-serif text-4xl font-semibold tracking-tight">₹0</p>
          <p className="mt-1 text-sm text-content-muted">forever</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {FREE_FEATURES.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-content-secondary">
                <span className="text-accent" aria-hidden="true">
                  +
                </span>
                {feature}
              </li>
            ))}
            {FREE_MISSING.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-content-muted">
                <span aria-hidden="true">−</span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <Link href="/calculators" className="btn btn-secondary w-full">
              Use the free tools
            </Link>
          </div>
        </div>

        <div className="rounded-xl bg-night p-6 text-on-night md:p-7">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-on-night-muted">Pro</p>
            <span className="rounded-full bg-highlight px-3 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-night">
              Most popular
            </span>
          </div>
          <p className="mt-3 font-serif text-4xl font-semibold tracking-tight">
            ₹299
            <span className="ml-1 font-sans text-base font-normal text-on-night-muted">/month</span>
          </p>
          <p className="mt-1 text-sm text-on-night-muted">or ₹2,499/year — save 30%</p>
          <ul className="mt-6 space-y-2.5 text-sm">
            {PRO_FEATURES.map((feature) => (
              <li key={feature} className="flex gap-2.5 text-on-night-muted">
                <span className="text-highlight" aria-hidden="true">
                  +
                </span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-auto pt-6">
            <Link href="/pro/checkout" className="btn btn-night w-full">
              Start Pro
            </Link>
            <p className="mt-2 text-center text-xs text-on-night-muted">Cancel anytime. No questions asked.</p>
          </div>
        </div>
      </div>

      <section aria-labelledby="compare-heading" className="space-y-5">
        <div>
          <p className="eyebrow">Compare</p>
          <h2 id="compare-heading" className="display-tight mt-2 text-2xl">
            What changes with Pro
          </h2>
        </div>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-surface-subtle">
                <th className="px-4 py-3 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                  Feature
                </th>
                <th className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                  Free
                </th>
                <th className="px-4 py-3 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-accent-ink">
                  Pro
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON.map(([feature, free, pro]) => (
                <tr key={feature} className="border-t border-line">
                  <td className="px-4 py-3 text-content-secondary">{feature}</td>
                  <td className="metric px-4 py-3 text-center text-content-muted">{free}</td>
                  <td className="metric px-4 py-3 text-center font-medium text-content-primary">{pro}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl space-y-3">
        <div>
          <p className="eyebrow">Questions</p>
          <h2 id="faq-heading" className="display-tight mt-2 text-2xl">
            Common questions
          </h2>
        </div>
        {FAQ.map((faq) => (
          <details key={faq.q} className="card group p-4">
            <summary className="cursor-pointer list-none font-medium text-content-primary">
              <span className="flex items-center justify-between gap-3">
                {faq.q}
                <span className="text-content-muted transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-content-secondary">{faq.a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
