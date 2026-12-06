"use client";

import { useTranslations } from "next-intl";

import { formatCurrency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";

export default function PriceLabel({ inr, usd }: { inr: number; usd: number }) {
  const t = useTranslations("Home");
  const { currency, locale } = useCurrency();
  const amount = currency === "INR" ? inr : usd;

  return (
    <span>
      {formatCurrency(amount, currency, { locale, maximumFractionDigits: 0 })}
      <span className="text-sm font-normal text-content-secondary">{t("proPerMonth")}</span>
    </span>
  );
}
