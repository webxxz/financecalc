"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import CalculatorSearch from "@/components/CalculatorSearch";
import CurrencySelect from "@/components/CurrencySelect";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import NavUsageIndicator from "@/components/NavUsageIndicator";
import { Link, usePathname } from "@/i18n/navigation";

const NAV_LINKS = [
  { href: "/calculators", key: "calculators", match: "/calculators" },
  { href: "/decide", key: "decide", match: "/decide" },
  { href: "/learn/what-is-emi", key: "learn", match: "/learn" },
  { href: "/dashboard", key: "dashboard", match: "/dashboard" },
] as const;

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className={className}>
      <path d="M4 12 12 4M6 4h6v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function SiteHeader() {
  const t = useTranslations("Nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (match: string) => pathname === match || pathname.startsWith(`${match}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-page/85 backdrop-blur-md">
      <div className="container-fc flex h-16 items-center justify-between gap-3">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label={t("home")}>
          <span className="relative flex size-8 items-center justify-center rounded-[9px] bg-accent text-on-accent">
            <span className="font-serif text-[17px] leading-none">F</span>
            <span className="absolute right-1 top-1 size-1.5 rounded-full bg-highlight" />
          </span>
          <span className="font-serif text-[19px] leading-none tracking-tight text-content-primary">
            FinanceCalc
            <span className="ml-0.5 align-super font-mono text-[9px] tracking-normal text-content-muted">.tech</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={t("primary")}>
          {NAV_LINKS.map((link) => {
            const active = isActive(link.match);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm transition-colors ${
                  active
                    ? "text-content-primary after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:rounded-full after:bg-accent"
                    : "text-content-secondary hover:text-content-primary"
                }`}
              >
                {t(link.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <CalculatorSearch />
          <span className="hidden md:inline-flex">
            <CurrencySelect
              label={false}
              className="flex"
              selectClassName="field field-mono w-[4.75rem] py-1.5 text-xs"
            />
          </span>
          <span className="hidden lg:inline-flex">
            <LocaleSwitcher
              label={false}
              className="flex"
              selectClassName="field field-mono w-[5.75rem] py-1.5 text-xs"
            />
          </span>
          <span className="hidden md:inline-flex">
            <NavUsageIndicator />
          </span>
          <Link href="/pro" className="btn btn-ghost btn-sm hidden sm:inline-flex">
            <span className="size-1.5 rounded-full bg-highlight" aria-hidden="true" />
            {t("pro")}
          </Link>
          <Link href="/decide" className="btn btn-primary btn-sm">
            {t("askAi")}
            <ArrowIcon className="size-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            className="flex size-9 items-center justify-center rounded-lg border border-line text-content-secondary transition-colors hover:bg-surface-subtle hover:text-content-primary lg:hidden"
          >
            <span className="sr-only">{t("menu")}</span>
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="size-5">
              {open ? (
                <path d="m5 5 10 10M15 5 5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              ) : (
                <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div id="mobile-nav" className="border-t border-line bg-page lg:hidden">
          <nav className="container-fc grid gap-1 py-4" aria-label={t("mobile")}>
            <CalculatorSearch variant="menu" enableShortcut={false} onOpen={() => setOpen(false)} />
            {NAV_LINKS.map((link) => {
              const active = isActive(link.match);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between rounded-lg px-3 py-3 text-base ${
                    active ? "bg-accent-soft text-accent-ink" : "text-content-secondary hover:bg-surface-subtle"
                  }`}
                >
                  {t(link.key)}
                  <ArrowIcon className="size-4 opacity-40" />
                </Link>
              );
            })}
            <div className="mt-2 grid gap-3 border-t border-line pt-4">
              <CurrencySelect
                className="flex items-center justify-between gap-3"
                selectClassName="field field-mono w-40 py-2 text-sm"
              />
              <LocaleSwitcher
                className="flex items-center justify-between gap-3"
                selectClassName="field field-mono w-40 py-2 text-sm"
              />
              <div className="flex items-center justify-between gap-3">
                <NavUsageIndicator />
                <Link href="/pro" className="btn btn-secondary btn-sm">
                  {t("goPro")}
                </Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
