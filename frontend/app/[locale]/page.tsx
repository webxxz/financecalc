import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import HeroSnapshot from "@/components/HeroSnapshot";
import PriceLabel from "@/components/PriceLabel";
import RecentCalculators from "@/components/RecentCalculators";
import { Link } from "@/i18n/navigation";
import { ALL_CALCULATORS, CALCULATOR_COUNT, CALCULATOR_GROUPS, calculatorHref } from "@/lib/calculators";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export const revalidate = 3600;

const EXAMPLE_KEYS = ["home", "creditCard", "retire", "refinance"] as const;

const POPULAR_SLUGS = ["emi", "sip", "compound-interest", "credit-card-payoff", "retirement-corpus", "mortgage"] as const;
const POPULAR_ITEMS = POPULAR_SLUGS.map((slug) => ALL_CALCULATORS.find((item) => item.slug === slug)).filter(
  (item): item is (typeof ALL_CALCULATORS)[number] => Boolean(item)
);

const LEARN_LINKS = [
  { href: "/learn/what-is-emi", key: "whatIsEmi" },
  { href: "/learn/sip-vs-lump-sum", key: "sipVsLumpSum" },
  { href: "/learn/rent-vs-buy-guide", key: "rentVsBuy" },
  { href: "/learn/how-to-save-income-tax", key: "savingIncomeTax" },
] as const;

const GROUP_START = new Map<string, number>(
  CALCULATOR_GROUPS.reduce<[string, number][]>((acc, group) => {
    const start = acc.length === 0 ? 0 : acc[acc.length - 1][1] + CALCULATOR_GROUPS[acc.length - 1].items.length;
    acc.push([group.id, start]);
    return acc;
  }, [])
);

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Home");
  const tFooter = await getTranslations("Footer");

  return (
    <div className="space-y-20 md:space-y-28">
      <section className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div>
          <p className="eyebrow flex items-center gap-3">
            <span className="h-px w-8 bg-highlight" aria-hidden="true" />
            {t("eyebrow")}
          </p>
          <h1 className="display mt-6 text-[clamp(2.75rem,6vw,4.5rem)]">
            {t("titleLine1")}
            <br />
            {t("titleLine2")}
            <br />
            <span className="italic text-accent-ink">{t("titleAccent")}</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-content-secondary">{t("intro")}</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/decide" className="btn btn-primary btn-lg">
              {t("ctaPrimary")}
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4">
                <path
                  d="M4 12 12 4M6 4h6v6"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
            <Link href="/calculators" className="btn btn-secondary btn-lg">
              {t("ctaSecondary")}
            </Link>
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1">{t("popularLabel")}</span>
            {POPULAR_ITEMS.map((item) => (
              <Link
                key={item.slug}
                href={calculatorHref(item.slug)}
                className="chip min-h-9 px-3 text-[13px] transition-colors hover:border-line-strong hover:bg-surface hover:text-content-primary"
              >
                {item.title}
              </Link>
            ))}
          </div>
          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-5">
            <div className="flex flex-col">
              <dt className="eyebrow leading-snug">{t("calcCountLabel")}</dt>
              <dd className="metric mt-auto pt-2 text-2xl font-medium">{CALCULATOR_COUNT}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="eyebrow leading-snug">{t("signupLabel")}</dt>
              <dd className="metric mt-auto pt-2 text-2xl font-medium">{t("signupValue")}</dd>
            </div>
            <div className="flex flex-col">
              <dt className="eyebrow leading-snug">{t("formulasLabel")}</dt>
              <dd className="metric mt-auto pt-2 text-2xl font-medium">{t("formulasValue")}</dd>
            </div>
          </dl>
        </div>

        <HeroSnapshot />
      </section>

      <RecentCalculators />

      <section aria-labelledby="index-heading">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
          <div>
            <p className="eyebrow">{t("indexEyebrow")}</p>
            <h2 id="index-heading" className="display-tight mt-3 text-3xl md:text-4xl">
              {t("indexHeading")}
            </h2>
          </div>
          <Link href="/calculators" className="btn btn-ghost btn-sm">
            {t("viewDetails")}
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {CALCULATOR_GROUPS.map((group) => {
            const start = GROUP_START.get(group.id) ?? 0;
            return (
              <div key={group.id}>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-sm font-semibold tracking-tight text-content-primary">{group.name}</h3>
                  <span className="metric text-[11px] text-content-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-content-secondary">{group.blurb}</p>
                <ul className="mt-4 border-t border-line">
                  {group.items.map((item, itemIndex) => (
                    <li key={item.slug}>
                      <Link href={calculatorHref(item.slug)} className="ledger-row group text-content-secondary">
                        <span className="metric w-5 shrink-0 text-[11px] text-content-muted">
                          {String(start + itemIndex + 1).padStart(2, "0")}
                        </span>
                        <span className="shrink-0 text-sm font-medium text-content-primary group-hover:text-accent-ink">
                          {item.title}
                        </span>
                        <span className="ledger-leader" aria-hidden="true" />
                        <span className="text-xs text-content-muted transition-transform group-hover:translate-x-0.5 group-hover:text-accent">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-2xl bg-night px-6 py-10 text-on-night md:px-12 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-on-night-muted">
              <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
              {t("labEyebrow")}
            </p>
            <h2 className="display-tight mt-5 max-w-xl text-3xl text-on-night md:text-[2.6rem]">{t("labHeading")}</h2>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-on-night-muted">{t("labBody")}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/decide" className="btn btn-night">
                {t("labCta")}
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/calculators" className="btn border-night-line bg-transparent text-on-night hover:bg-white/5">
                {t("labSecondary")}
              </Link>
            </div>
          </div>

          <div className="rounded-xl border border-night-line bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-night-muted">{t("tryAsking")}</p>
            <ul className="mt-3 grid gap-2">
              {EXAMPLE_KEYS.map((key) => (
                <li key={key}>
                  <Link
                    href="/decide"
                    className="flex items-start gap-2.5 rounded-lg px-3 py-2.5 text-sm text-on-night transition-colors hover:bg-white/10"
                  >
                    <span className="mt-0.5 font-mono text-xs text-highlight" aria-hidden="true">
                      ?
                    </span>
                    {t(`examples.${key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="grid gap-10 border-y border-line py-10 md:grid-cols-3 md:gap-6 md:py-12">
        {[
          {
            value: `${CALCULATOR_COUNT}`,
            label: t("stats.calculatorsLabel"),
            body: t("stats.calculatorsBody"),
          },
          {
            value: "5",
            label: t("stats.scenariosLabel"),
            body: t("stats.scenariosBody"),
          },
          {
            value: "1",
            label: t("stats.methodLabel"),
            body: t("stats.methodBody"),
          },
        ].map((stat) => (
          <div key={stat.label} className="md:border-l md:border-line md:pl-6 md:first:border-l-0 md:first:pl-0">
            <p className="font-serif text-5xl leading-none tracking-tight text-content-primary">{stat.value}</p>
            <p className="eyebrow mt-3">{stat.label}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-content-secondary">{stat.body}</p>
          </div>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <p className="eyebrow">{t("learnEyebrow")}</p>
          <h2 className="display-tight mt-3 text-3xl">{t("learnHeading")}</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-content-secondary">{t("learnBody")}</p>
        </div>
        <ul className="grid gap-2 sm:grid-cols-2">
          {LEARN_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="flex items-center justify-between rounded-lg border border-line bg-surface px-4 py-3.5 text-sm font-medium transition-colors hover:border-line-strong hover:bg-surface-subtle"
              >
                {tFooter(`links.${link.key}`)}
                <span className="text-content-muted" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col gap-6 rounded-2xl border border-line bg-highlight-soft/60 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div>
          <p className="eyebrow">{t("proEyebrow")}</p>
          <h2 className="display-tight mt-2 text-2xl md:text-3xl">{t("proHeading")}</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-content-secondary">{t("proBody")}</p>
        </div>
        <div className="flex items-center gap-4 md:flex-col md:items-end">
          <p className="metric text-lg font-medium">
            <PriceLabel inr={299} usd={29} />
          </p>
          <Link href="/pro" className="btn btn-primary">
            {t("proCta")}
          </Link>
        </div>
      </section>
    </div>
  );
}
