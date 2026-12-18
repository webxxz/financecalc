import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";

import { CALCULATOR_COUNT, CALCULATOR_GROUPS, calculatorHref } from "@/lib/calculators";

export const metadata: Metadata = {
  title: "All financial calculators",
  description: `Browse all ${CALCULATOR_COUNT} FinanceCalc calculators for loans, investing, tax, retirement, and currency — each with a transparent breakdown of the math.`,
  alternates: {
    canonical: "https://www.financecalc.tech/calculators",
  },
};

export default function CalculatorsIndexPage() {
  return (
    <div className="space-y-16">
      <header className="border-b border-line pb-10">
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-highlight" aria-hidden="true" />
          The index
        </p>
        <h1 className="display mt-5 max-w-3xl text-[clamp(2.5rem,5vw,3.75rem)]">
          {CALCULATOR_COUNT} ways to check the math.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-content-secondary">
          Each calculator runs on the same validated engine and returns a breakdown, not just an answer. Pick a category,
          or jump straight to the tool you need.
        </p>
        <nav aria-label="Calculator categories" className="mt-7 flex flex-wrap gap-2">
          {CALCULATOR_GROUPS.map((group) => (
            <a key={group.id} href={`#${group.id}`} className="chip transition-colors hover:border-line-strong hover:text-content-primary">
              {group.name}
              <span className="metric text-[10px] text-content-muted">{String(group.items.length).padStart(2, "0")}</span>
            </a>
          ))}
        </nav>
      </header>

      {CALCULATOR_GROUPS.map((group) => (
        <section key={group.id} id={group.id} className="scroll-mt-24" aria-labelledby={`${group.id}-heading`}>
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <div>
              <h2 id={`${group.id}-heading`} className="display-tight text-3xl">
                {group.name}
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-content-secondary">{group.blurb}</p>
            </div>
            <p className="metric text-[11px] uppercase tracking-[0.12em] text-content-muted">
              {String(group.items.length).padStart(2, "0")} tools
            </p>
          </div>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={calculatorHref(item.slug)}
                  className="card card-hover group flex h-full flex-col justify-between p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-base font-semibold tracking-tight text-content-primary">{item.title}</h3>
                      <span
                        className="mt-0.5 text-content-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-content-secondary">{item.description}</p>
                  </div>
                  <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-content-muted">
                    {group.name}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="flex flex-col gap-5 rounded-2xl bg-night p-6 text-on-night md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-on-night-muted">Can’t find the right tool?</p>
          <h2 className="display-tight mt-2 text-2xl text-on-night md:text-3xl">Describe the decision instead.</h2>
        </div>
        <Link href="/decide" className="btn btn-night shrink-0">
          Open the Decision Lab
          <span aria-hidden="true">→</span>
        </Link>
      </section>
    </div>
  );
}
