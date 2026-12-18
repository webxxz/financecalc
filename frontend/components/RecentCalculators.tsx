"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { CALCULATOR_GROUPS, calculatorHref } from "@/lib/calculators";
import { clearRecentCalculators, useRecentCalculatorSlugs } from "@/lib/recent-calculators";

const CALCULATOR_BY_SLUG = new Map(
  CALCULATOR_GROUPS.flatMap((group) => group.items.map((item) => [item.slug, { calculator: item, group: group.name }] as const))
);

export default function RecentCalculators() {
  const t = useTranslations("Home");
  const slugs = useRecentCalculatorSlugs();

  const entries = slugs.flatMap((slug) => {
    const entry = CALCULATOR_BY_SLUG.get(slug);
    return entry ? [entry] : [];
  });

  if (entries.length === 0) return null;

  return (
    <section aria-labelledby="recent-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="eyebrow">{t("recentEyebrow")}</p>
          <h2 id="recent-heading" className="display-tight mt-2 text-2xl md:text-3xl">
            {t("recentHeading")}
          </h2>
        </div>
        <button type="button" onClick={clearRecentCalculators} className="btn btn-ghost btn-sm">
          {t("recentClear")}
        </button>
      </div>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map(({ calculator, group }) => (
          <li key={calculator.slug}>
            <Link
              href={calculatorHref(calculator.slug)}
              className="card card-hover group flex h-full items-center justify-between gap-4 px-4 py-3.5"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-content-primary">{calculator.title}</span>
                <span className="mt-1 block truncate font-mono text-[10px] uppercase tracking-[0.12em] text-content-muted">
                  {group}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="shrink-0 text-content-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
              >
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
