"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { formatCurrency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";

const PRINCIPAL = 500_000;
const ANNUAL_RATE = 0.085;
const MONTHS = 240;

export default function HeroSnapshot() {
  const t = useTranslations("Home.snapshot");
  const { currency, locale } = useCurrency();

  const monthlyRate = ANNUAL_RATE / 12;
  const growth = Math.pow(1 + monthlyRate, MONTHS);
  const emi = (PRINCIPAL * monthlyRate * growth) / (growth - 1);
  const total = emi * MONTHS;
  const interest = total - PRINCIPAL;
  const principalPct = Math.round((PRINCIPAL / total) * 100);
  const interestPct = 100 - principalPct;

  const money = (value: number) => formatCurrency(value, currency, { locale, maximumFractionDigits: 0 });

  return (
    <div className="relative">
      <div className="absolute -inset-3 -z-10 rounded-[1.4rem] bg-accent-soft/70 blur-2xl" aria-hidden="true" />
      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
          <span className="eyebrow">{t("eyebrow")}</span>
          <span className="chip chip-highlight font-mono text-[10px] uppercase tracking-[0.1em]">{t("badge")}</span>
        </div>
        <div className="px-5 py-6">
          <p className="text-sm text-content-secondary">{t("line", { principal: money(PRINCIPAL) })}</p>
          <p className="metric mt-3 text-5xl font-medium tracking-tight text-content-primary">
            {money(emi)}
            <span className="ml-1 text-base font-normal text-content-muted">{t("perMonth")}</span>
          </p>

          <div className="mt-6 h-2.5 w-full overflow-hidden rounded-full bg-surface-inset" aria-hidden="true">
            <div className="h-full rounded-full bg-accent" style={{ width: `${principalPct}%` }} />
          </div>
          <div className="mt-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
            <span>{t("principalShare", { pct: principalPct })}</span>
            <span>{t("interestShare", { pct: interestPct })}</span>
          </div>

          <dl className="mt-6 divide-y divide-line text-sm">
            <div className="flex items-baseline justify-between py-2.5">
              <dt className="text-content-secondary">{t("principal")}</dt>
              <dd className="metric">{money(PRINCIPAL)}</dd>
            </div>
            <div className="flex items-baseline justify-between py-2.5">
              <dt className="text-content-secondary">{t("totalInterest")}</dt>
              <dd className="metric">{money(interest)}</dd>
            </div>
            <div className="flex items-baseline justify-between py-2.5">
              <dt className="font-medium text-content-primary">{t("totalRepay")}</dt>
              <dd className="metric font-medium text-content-primary">{money(total)}</dd>
            </div>
          </dl>
        </div>
        <div className="flex items-center justify-between border-t border-line bg-surface-subtle px-5 py-3.5">
          <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
            {t("computedBy")}
          </span>
          <Link href="/calculators/emi" className="text-sm font-medium text-accent-ink hover:text-accent">
            {t("open")} →
          </Link>
        </div>
      </div>
    </div>
  );
}
