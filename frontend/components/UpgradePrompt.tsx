"use client";

import { Link } from "@/i18n/navigation";

type Props = {
  reason: "ai_limit" | "scenario_limit";
  compact?: boolean;
};

export default function UpgradePrompt({ reason, compact }: Props) {
  const messages = {
    ai_limit: "You have used your 5 free AI queries for today.",
    scenario_limit: "You have used your 10 free scenario analyses for today.",
  };

  if (compact) {
    return (
      <div className="flex items-center justify-between gap-3 rounded-lg border border-highlight/40 bg-highlight-soft px-3 py-2">
        <p className="text-xs text-content-secondary">{messages[reason]}</p>
        <Link href="/pro" className="btn btn-primary btn-sm shrink-0">
          Upgrade
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-highlight/40 bg-highlight-soft p-5">
      <p className="font-medium text-content-primary">{messages[reason]}</p>
      <p className="mt-1 text-sm text-content-secondary">
        Pro removes the daily caps and adds saved goals, PDF exports, and deeper analysis.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Link href="/pro" className="btn btn-primary btn-sm">
          See Pro — ₹299/month
        </Link>
        <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
          Free queries reset at midnight
        </p>
      </div>
    </div>
  );
}
