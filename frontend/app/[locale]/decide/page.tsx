"use client";

import { Link } from "@/i18n/navigation";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import ChatInterface from "@/components/ChatInterface";
import { useUsage } from "@/lib/usage-context";

const ScenarioCard = dynamic(() => import("@/components/ScenarioCard"), { ssr: false });
const SCENARIOS = ["rent_vs_buy", "debt_vs_invest", "lumpsum_vs_sip", "early_retirement", "loan_comparison"] as const;

export default function DecidePage() {
  const { aiQueriesRemaining, isProUser } = useUsage();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  return (
    <div className="space-y-12">
      <header className="max-w-2xl">
        <p className="eyebrow">Decision Lab</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,4.5vw,3.5rem)]">
          Think it through, <em className="font-normal italic text-accent">then decide.</em>
        </h1>
        <p className="mt-4 text-[1.0625rem] leading-relaxed text-content-secondary">
          Describe a money decision in plain language. The engine runs the numbers and every trade-off behind them, so
          you can see why one path wins.
        </p>
      </header>

      {!isProUser && mounted && aiQueriesRemaining <= 2 ? (
        <div className="rounded-xl border border-highlight/40 bg-highlight-soft px-5 py-4 text-sm">
          <p className="font-medium text-content-primary">
            You have {aiQueriesRemaining} free AI {aiQueriesRemaining === 1 ? "query" : "queries"} left today.
          </p>
          <p className="mt-1 text-content-secondary">
            Unlimited analysis is part of Pro.{" "}
            <Link href="/pro" className="link font-medium">
              See Pro
            </Link>
          </p>
        </div>
      ) : null}

      <ChatInterface />

      <section aria-labelledby="scenarios-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
          <div>
            <p className="eyebrow">Scenario lab</p>
            <h2 id="scenarios-heading" className="display-tight mt-2 text-2xl">
              Compare the big forks
            </h2>
          </div>
          <p className="max-w-sm text-sm text-content-secondary">
            Five structured comparisons with adjustable assumptions — no signup required.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {SCENARIOS.map((scenario) => (
            <ScenarioCard key={scenario} scenario={scenario} />
          ))}
        </div>
      </section>
    </div>
  );
}
