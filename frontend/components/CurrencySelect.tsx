"use client";

import { useTranslations } from "next-intl";

import { CURRENCIES } from "@/lib/currency";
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
        {CURRENCIES.map((item) => (
          <option key={item.code} value={item.code}>
            {item.code} · {item.name}
          </option>
        ))}
      </select>
    </label>
  );
}
