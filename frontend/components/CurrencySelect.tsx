"use client";

import { useTranslations } from "next-intl";

import { CURRENCIES, MAJOR_COUNTRY_CURRENCIES } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";

type CurrencySelectProps = {
  id?: string;
  label?: string | false;
  className?: string;
  selectClassName?: string;
  ariaLabel?: string;
};

export default function CurrencySelect({
  id = "display-currency",
  label,
  className = "flex items-center gap-2",
  selectClassName = "field field-mono w-24 py-2 text-sm",
  ariaLabel,
}: CurrencySelectProps) {
  const t = useTranslations("Common");
  const { currency, setCurrency } = useCurrency();
  const resolvedLabel = label === undefined ? t("currency") : label;
  const resolvedAriaLabel = ariaLabel ?? t("displayCurrency");
  const isMajorCurrency = MAJOR_COUNTRY_CURRENCIES.some((country) => country.currency === currency);
  const currentCurrency = isMajorCurrency ? null : CURRENCIES.find((item) => item.code === currency);

  return (
    <label className={className}>
      {resolvedLabel ? <span className="eyebrow whitespace-nowrap">{resolvedLabel}</span> : null}
      <select
        id={id}
        className={selectClassName}
        value={currency}
        onChange={(event) => setCurrency(event.target.value)}
        aria-label={resolvedAriaLabel}
      >
        {MAJOR_COUNTRY_CURRENCIES.map((country) => (
          <option key={country.code} value={country.currency}>
            {country.name} · {country.currency}
          </option>
        ))}
        {currentCurrency ? (
          <option value={currentCurrency.code}>
            {currentCurrency.code} · {currentCurrency.name}
          </option>
        ) : null}
      </select>
    </label>
  );
}
