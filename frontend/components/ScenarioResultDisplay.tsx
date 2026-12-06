"use client";

import dynamic from "next/dynamic";
import { type ScenarioResponse } from "@/lib/api";
import { formatCurrency } from "@/lib/currency";
import ChartCard from "@/components/ChartCard";

const GrowthLineChart = dynamic(() => import("@/components/charts/GrowthLineChart"), { ssr: false });
const ShareResult = dynamic(() => import("@/components/ShareResult"), { ssr: false });

type Props = {
  result: ScenarioResponse;
  currency: string;
  onAskAI?: () => void;
};

type ValueRecord = Record<string, unknown>;
type LumpsumVsSipYear = { year: number; lumpsum: number; sip: number; sip_invested: number };

const POSITIVE_VERDICTS = new Set(["on_track", "buy", "lumpsum", "loan_a", "prepay"]);
const CAUTION_VERDICTS = new Set(["gap_exists", "rent", "sip", "loan_b", "invest"]);

function asRecord(value: unknown): ValueRecord | null {
  return typeof value === "object" && value !== null ? (value as ValueRecord) : null;
}

function asNumber(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function asBoolean(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

function formatLabel(label: string): string {
  return label
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface-subtle/60 px-3 py-2">
      <dt className="font-mono text-[10px] uppercase tracking-[0.08em] text-content-muted">{label}</dt>
      <dd className="metric mt-0.5 text-sm font-medium text-content-primary">{value}</dd>
    </div>
  );
}

function BetterChip() {
  return <span className="chip chip-accent">Better</span>;
}

export default function ScenarioResultDisplay({ result, currency, onAskAI }: Props) {
  const money = (amount: number) => formatCurrency(amount, currency, { maximumFractionDigits: 0 });

  const tone = POSITIVE_VERDICTS.has(result.verdict)
    ? "border-success/30 bg-success-soft text-success"
    : CAUTION_VERDICTS.has(result.verdict)
      ? "border-highlight/40 bg-highlight-soft text-content-primary"
      : "border-line bg-surface-subtle text-content-primary";

  const data = asRecord(result.data) ?? {};
  const buy = asRecord(data.buy);
  const rent = asRecord(data.rent);
  const prepay = asRecord(data.prepay);
  const invest = asRecord(data.invest);
  const lumpsum = asRecord(data.lumpsum);
  const sip = asRecord(data.sip);
  const coveragePercent = asNumber(data.coverage_percent);

  const yearlyComparison = Array.isArray(data.yearly_comparison)
    ? (data.yearly_comparison as LumpsumVsSipYear[])
    : [];

  return (
    <div className="space-y-6">
      <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${tone}`}>{result.verdict_label}</div>

      {result.scenario === "rent_vs_buy" ? (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <ChartCard title="Buy" className={result.verdict === "buy" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                {result.verdict === "buy" ? <BetterChip /> : null}
                <dl className="grid gap-2">
                  <Metric label="Monthly cost" value={money(asNumber(buy?.monthly_cost) ?? 0)} />
                  <Metric
                    label="Total cost over period"
                    value={money(asNumber(buy?.total_cost_over_period) ?? 0)}
                  />
                  <Metric
                    label="Property value at end"
                    value={money(asNumber(buy?.property_value_at_end) ?? 0)}
                  />
                  <Metric label="Net position" value={money(asNumber(buy?.net_position) ?? 0)} />
                </dl>
              </div>
            </ChartCard>

            <ChartCard title="Rent" className={result.verdict === "rent" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                {result.verdict === "rent" ? <BetterChip /> : null}
                <dl className="grid gap-2">
                  <Metric label="Monthly cost" value={money(asNumber(rent?.monthly_cost) ?? 0)} />
                  <Metric
                    label="Total rent over period"
                    value={money(asNumber(rent?.total_rent_over_period) ?? 0)}
                  />
                  <Metric
                    label="Investment value at end"
                    value={money(asNumber(rent?.investment_value_at_end) ?? 0)}
                  />
                  <Metric label="Net position" value={money(asNumber(rent?.net_position) ?? 0)} />
                </dl>
              </div>
            </ChartCard>
          </div>

          {asNumber(data.break_even_year) !== null ? (
            <p className="text-sm text-content-secondary">
              Break-even: buying pulls ahead after{" "}
              <span className="metric font-medium text-content-primary">{asNumber(data.break_even_year)} years</span>.
            </p>
          ) : null}
        </div>
      ) : null}

      {result.scenario === "debt_vs_invest" ? (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <ChartCard title="Prepay loan" className={result.verdict === "prepay" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {result.verdict === "prepay" ? <BetterChip /> : null}
                  <span className="chip">
                    {asBoolean(prepay?.guaranteed_return) ? "Guaranteed return" : "Market risk"}
                  </span>
                </div>
                <dl className="grid gap-2">
                  <Metric label="Interest saved" value={money(asNumber(prepay?.interest_saved) ?? 0)} />
                  <Metric
                    label="Effective loan rate"
                    value={`${(asNumber(prepay?.effective_loan_rate) ?? 0).toFixed(2)}%`}
                  />
                </dl>
              </div>
            </ChartCard>

            <ChartCard title="Invest surplus" className={result.verdict === "invest" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-2">
                  {result.verdict === "invest" ? <BetterChip /> : null}
                  <span className="chip">
                    {asBoolean(invest?.guaranteed_return) ? "Guaranteed return" : "Market risk"}
                  </span>
                </div>
                <dl className="grid gap-2">
                  <Metric label="Investment value" value={money(asNumber(invest?.investment_value) ?? 0)} />
                  <Metric label="Net gain" value={money(asNumber(invest?.net_gain) ?? 0)} />
                </dl>
              </div>
            </ChartCard>
          </div>

          <div className="rounded-xl border border-line bg-surface-subtle px-4 py-3 text-sm">
            <span className="text-content-secondary">Difference </span>
            <span className="metric font-semibold text-content-primary">
              {money(asNumber(data.difference) ?? 0)}
            </span>
          </div>
        </div>
      ) : null}

      {result.scenario === "lumpsum_vs_sip" ? (
        <div className="space-y-4">
          {yearlyComparison.length > 0 ? (
            <ChartCard title="Yearly comparison">
              <GrowthLineChart
                data={yearlyComparison.map((item) => ({ year: item.year, value: item.lumpsum, invested: item.sip }))}
                currency={currency}
              />
            </ChartCard>
          ) : null}

          <div className="grid gap-4 md:grid-cols-2">
            <ChartCard title="Lump sum" className={result.verdict === "lumpsum" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                {result.verdict === "lumpsum" ? <BetterChip /> : null}
                <dl className="grid gap-2">
                  <Metric label="Invested" value={money(asNumber(lumpsum?.invested) ?? 0)} />
                  <Metric label="Final value" value={money(asNumber(lumpsum?.final_value) ?? 0)} />
                  <Metric label="Total gain" value={money(asNumber(lumpsum?.total_gain) ?? 0)} />
                </dl>
              </div>
            </ChartCard>

            <ChartCard title="SIP" className={result.verdict === "sip" ? "ring-1 ring-accent" : ""}>
              <div className="space-y-3">
                {result.verdict === "sip" ? <BetterChip /> : null}
                <dl className="grid gap-2">
                  <Metric label="Monthly amount" value={money(asNumber(sip?.monthly_amount) ?? 0)} />
                  <Metric label="Final value" value={money(asNumber(sip?.final_value) ?? 0)} />
                  <Metric label="Total gain" value={money(asNumber(sip?.total_gain) ?? 0)} />
                </dl>
              </div>
            </ChartCard>
          </div>
        </div>
      ) : null}

      {result.scenario === "early_retirement" ? (
        <ChartCard title="Retirement readiness">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-content-secondary">Coverage</span>
              <span className="metric font-semibold text-content-primary">
                {coveragePercent === null ? "—" : `${coveragePercent}%`}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-surface-inset">
              <div
                className={`h-full ${
                  (coveragePercent ?? 0) >= 100
                    ? "bg-success"
                    : (coveragePercent ?? 0) >= 70
                      ? "bg-highlight"
                      : "bg-danger"
                }`}
                style={{ width: `${Math.max(0, Math.min(coveragePercent ?? 0, 100))}%` }}
              />
            </div>
            <dl className="grid gap-2 md:grid-cols-2">
              <Metric label="Projected corpus" value={money(asNumber(data.projected_corpus) ?? 0)} />
              <Metric label="Required corpus" value={money(asNumber(data.required_corpus) ?? 0)} />
              <Metric label="Corpus gap" value={money(asNumber(data.corpus_gap) ?? 0)} />
              <Metric
                label="Extra monthly savings needed"
                value={money(asNumber(data.additional_monthly_savings_needed) ?? 0)}
              />
            </dl>
          </div>
        </ChartCard>
      ) : null}

      {result.insights.length > 0 ? (
        <ChartCard title="Insights">
          <ol className="space-y-2">
            {result.insights.map((insight, index) => (
              <li key={`${result.scenario}-insight-${index}`} className="flex gap-3 text-sm text-content-secondary">
                <span className="metric mt-0.5 text-[11px] text-content-muted">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{insight}</span>
              </li>
            ))}
          </ol>
        </ChartCard>
      ) : null}

      <ShareResult title={`${result.scenario.replace(/_/g, " ")} analysis`} summary={result.verdict_label} />

      {onAskAI ? (
        <button type="button" onClick={onAskAI} className="btn btn-primary">
          Ask AI for next steps
        </button>
      ) : null}

      {!["rent_vs_buy", "debt_vs_invest", "lumpsum_vs_sip", "early_retirement"].includes(result.scenario) ? (
        <ChartCard title="Scenario summary">
          <p className="text-sm text-content-secondary">
            {formatLabel(result.scenario)} result is available. Detailed UI for this scenario will be added in the next
            step.
          </p>
        </ChartCard>
      ) : null}
    </div>
  );
}
