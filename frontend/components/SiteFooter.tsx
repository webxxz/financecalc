import { getTranslations } from "next-intl/server";

import { Link } from "@/i18n/navigation";
import { ALL_CALCULATORS, calculatorHref } from "@/lib/calculators";

const POPULAR = ["emi", "sip", "mortgage", "credit-card-payoff", "tax", "retirement-withdrawal"] as const;

const LEARN_LINKS = [
  { href: "/learn/what-is-emi", key: "whatIsEmi" },
  { href: "/learn/sip-vs-lump-sum", key: "sipVsLumpSum" },
  { href: "/learn/rent-vs-buy-guide", key: "rentVsBuy" },
  { href: "/learn/how-to-save-income-tax", key: "savingIncomeTax" },
] as const;

export default async function SiteFooter() {
  const t = await getTranslations("Footer");
  const year = new Date().getFullYear();
  const calculators = POPULAR.map((slug) => ALL_CALCULATORS.find((item) => item.slug === slug)).filter(
    (item): item is (typeof ALL_CALCULATORS)[number] => Boolean(item)
  );

  return (
    <footer className="mt-24 border-t border-line bg-surface">
      <div className="container-fc grid gap-12 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="max-w-xs">
          <Link href="/" className="flex items-center gap-2.5" aria-label="FinanceCalc home">
            <span className="relative flex size-8 items-center justify-center rounded-[9px] bg-accent text-on-accent">
              <span className="font-serif text-[17px] leading-none">F</span>
              <span className="absolute right-1 top-1 size-1.5 rounded-full bg-highlight" />
            </span>
            <span className="font-serif text-[19px] leading-none tracking-tight text-content-primary">
              FinanceCalc
              <span className="ml-0.5 align-super font-mono text-[9px] tracking-normal text-content-muted">.tech</span>
            </span>
          </Link>
          <p className="mt-4 text-sm leading-relaxed text-content-secondary">{t("tagline")}</p>
          <p className="mt-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-content-muted">
            <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
            {t("engineOperational")}
          </p>
        </div>

        <nav aria-label={t("calculators")}>
          <p className="eyebrow">{t("calculators")}</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {calculators.map((item) => (
              <li key={item.slug}>
                <Link href={calculatorHref(item.slug)} className="text-content-secondary transition-colors hover:text-content-primary">
                  {item.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/calculators" className="text-accent-ink transition-colors hover:text-accent">
                {t("allCalculators", { count: ALL_CALCULATORS.length })} →
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label={t("learn")}>
          <p className="eyebrow">{t("learn")}</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            {LEARN_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-content-secondary transition-colors hover:text-content-primary">
                  {t(`links.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("company")}>
          <p className="eyebrow">{t("company")}</p>
          <ul className="mt-4 grid gap-2.5 text-sm">
            <li>
              <Link href="/decide" className="text-content-secondary transition-colors hover:text-content-primary">
                {t("decisionLab")}
              </Link>
            </li>
            <li>
              <Link href="/pro" className="text-content-secondary transition-colors hover:text-content-primary">
                {t("pro")}
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="text-content-secondary transition-colors hover:text-content-primary">
                {t("dashboard")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-content-secondary transition-colors hover:text-content-primary">
                {t("contact")}
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="container-fc flex flex-col gap-3 py-6 text-xs text-content-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright", { year })}</p>
          <p className="font-mono uppercase tracking-[0.12em]">{t("builtOn")}</p>
        </div>
      </div>
    </footer>
  );
}
