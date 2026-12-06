"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Link } from "@/i18n/navigation";

import { useUsage } from "@/lib/usage-context";

export default function NavUsageIndicator() {
  const t = useTranslations("Nav");
  const { aiQueriesRemaining, isProUser } = useUsage();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  if (!mounted) return null;

  if (isProUser) {
    return (
      <Link href="/pro" className="chip chip-accent">
        <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
        {t("usage.proActive")}
      </Link>
    );
  }

  const remaining = aiQueriesRemaining === Infinity ? 5 : aiQueriesRemaining;

  return (
    <Link href="/pro" className="chip transition-colors hover:border-line-strong hover:text-content-primary">
      <span className="metric text-[11px] font-medium">{remaining}</span>
      <span className="text-[11px]">{t("usage.ofFive")}</span>
    </Link>
  );
}
