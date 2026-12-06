"use client";

import { useLocale, useTranslations } from "next-intl";

import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const LOCALE_LABELS: Record<string, string> = {
  en: "English",
  hi: "हिन्दी",
  es: "Español",
};

type LocaleSwitcherProps = {
  id?: string;
  label?: string | false;
  className?: string;
  selectClassName?: string;
  ariaLabel?: string;
};

export default function LocaleSwitcher({
  id = "display-language",
  label,
  className = "flex items-center gap-2",
  selectClassName = "field field-mono w-28 py-2 text-sm",
  ariaLabel,
}: LocaleSwitcherProps) {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const resolvedLabel = label === undefined ? t("language") : label;
  const resolvedAriaLabel = ariaLabel ?? t("switchLanguage");

  const onChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = event.target.value;
    const query = window.location.search;
    router.replace(`${pathname}${query}`, { locale: nextLocale });
  };

  return (
    <label className={className}>
      {resolvedLabel ? <span className="eyebrow whitespace-nowrap">{resolvedLabel}</span> : null}
      <select
        id={id}
        className={selectClassName}
        value={locale}
        onChange={onChange}
        aria-label={resolvedAriaLabel}
      >
        {routing.locales.map((item) => (
          <option key={item} value={item}>
            {LOCALE_LABELS[item] ?? item}
          </option>
        ))}
      </select>
    </label>
  );
}
