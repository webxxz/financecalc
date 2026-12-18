"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { FormEvent, useState, useSyncExternalStore } from "react";

import { type DecisionResponse, runDecision } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { formatCurrency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import { useUsage } from "@/lib/usage-context";

const UpgradePrompt = dynamic(() => import("@/components/UpgradePrompt"), { ssr: false });

export default function ChatInterface() {
  const t = useTranslations("Chat");
  const { currency, locale } = useCurrency();
  const { aiQueriesRemaining, isProUser, consumeAIQuery } = useUsage();
  const money = (value: number) => formatCurrency(value, currency, { locale, maximumFractionDigits: 0 });
  const examplePrompts = [
    t("examples.prepay"),
    t("examples.lumpsum", { amount: money(1_000_000) }),
    t("examples.retire", { amount: money(20_000_000) }),
  ];
  const [message, setMessage] = useState("");
  const [result, setResult] = useState<DecisionResponse | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const sendMessage = async (event: FormEvent) => {
    event.preventDefault();
    if (!message.trim()) return;

    setLoading(true);
    setError("");

    const allowed = consumeAIQuery();
    if (!allowed) {
      setError("__limit_reached__");
      setLoading(false);
      return;
    }

    try {
      const data = await runDecision({ message });
      setResult(data);
      trackEvent("ai_query", {
        calculator_type: "decision_engine",
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to get AI decision");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card overflow-hidden" aria-labelledby="ask-ai-heading">
      <div className="border-b border-line px-5 py-4 md:px-6">
        <p className="eyebrow">Decision engine</p>
        <h2 id="ask-ai-heading" className="display-tight mt-2 text-xl">
          Describe the decision
        </h2>
      </div>

      <form onSubmit={sendMessage} className="space-y-3 px-5 py-5 md:px-6">
        <label htmlFor="decision-input" className="sr-only">
          Your financial question
        </label>
        <textarea
          id="decision-input"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          rows={3}
          placeholder="e.g. Should I prepay my home loan or invest the surplus?"
          className="field resize-y"
        />

        <div className="flex flex-wrap gap-1.5">
          {examplePrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => setMessage(prompt)}
              className="chip max-w-full whitespace-normal text-left leading-snug transition-colors hover:border-line-strong hover:text-content-primary"
            >
              {prompt}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {!isProUser && mounted ? (
            <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-content-muted">
              {aiQueriesRemaining} free {aiQueriesRemaining === 1 ? "query" : "queries"} left today
            </p>
          ) : (
            <span />
          )}
          <button type="submit" disabled={loading || !message.trim()} className="btn btn-primary">
            {loading ? "Thinking…" : "Get decision"}
          </button>
        </div>
      </form>

      <div aria-live="polite" aria-busy={loading} className="px-5 pb-5 md:px-6">
        {loading ? (
          <div className="space-y-2" role="status" aria-label="Analysing your question">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton h-16 w-full" />
          </div>
        ) : null}

        {!loading && error === "__limit_reached__" ? (
          <div className="max-w-md">
            <UpgradePrompt reason="ai_limit" />
          </div>
        ) : null}

        {!loading && error && error !== "__limit_reached__" ? (
          <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
            {error}
          </p>
        ) : null}

        {!loading && result ? (
          <div className="space-y-5 border-t border-line pt-5">
            <div>
              <p className="eyebrow">Verdict</p>
              <p className="display-tight mt-2 text-2xl text-accent-ink">
                {result.verdict_label ?? result.verdict ?? "Not enough information yet"}
              </p>
              {result.recommendation_strength ? (
                <span className="chip mt-2 capitalize">{result.recommendation_strength} signal</span>
              ) : null}
            </div>

            {result.reasoning ? (
              <p className="border-l-2 border-accent pl-3 text-sm leading-relaxed text-content-secondary">
                {result.reasoning}
              </p>
            ) : null}

            {result.comparison.length > 0 ? (
              <div className="grid gap-3 sm:grid-cols-2">
                {result.comparison.map((option) => (
                  <div key={option.option} className="card-subtle p-4">
                    <p className="text-sm font-semibold text-content-primary">{option.option}</p>
                    <p className="metric mt-0.5 text-xs text-content-muted">{option.key_metric}</p>
                    <div className="mt-3 space-y-2 text-xs">
                      {option.pros.length > 0 ? (
                        <ul className="space-y-1">
                          {option.pros.map((pro) => (
                            <li key={pro} className="flex gap-2 text-content-secondary">
                              <span className="text-success" aria-hidden="true">+</span>
                              {pro}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      {option.cons.length > 0 ? (
                        <ul className="space-y-1">
                          {option.cons.map((con) => (
                            <li key={con} className="flex gap-2 text-content-secondary">
                              <span className="text-danger" aria-hidden="true">−</span>
                              {con}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            ) : null}

            {result.insights.length > 0 ? (
              <div>
                <h3 className="text-sm font-semibold tracking-tight">What moves the answer</h3>
                <ol className="mt-2 space-y-2">
                  {result.insights.map((insight, index) => (
                    <li key={insight} className="flex gap-3 text-sm text-content-secondary">
                      <span className="metric mt-0.5 text-[11px] text-content-muted">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {result.follow_up_question ? (
              <div className="rounded-lg border border-line bg-surface-subtle px-4 py-3 text-sm">
                <span className="font-medium text-content-primary">Refine it: </span>
                <span className="text-content-secondary">{result.follow_up_question}</span>
              </div>
            ) : null}

            {result.calculations_run.length > 0 ? (
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                Ran {result.calculations_run.join(" · ")}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
