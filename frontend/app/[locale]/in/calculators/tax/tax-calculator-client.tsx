"use client";

import dynamic from "next/dynamic";
import { FormEvent, useMemo, useState } from "react";
import { toast } from "sonner";

import ChartCard from "@/components/ChartCard";
import CurrencySelect from "@/components/CurrencySelect";
import { postCalculator, saveCalculation, type CalculatorResponse } from "@/lib/api";
import { formatCurrency, formatNumber } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import { auth } from "@/lib/firebase-client";

const CompareRegimesChart = dynamic(() => import("@/components/charts/CompareRegimesChart"), { ssr: false });

const CURRENCY_FIELDS = new Set([
  "gross_income",
  "taxable_income",
  "tax_before_cess",
  "cess",
  "total_tax",
  "net_income_after_tax",
  "monthly_take_home",
]);

function formatValue(key: string, value: unknown, currency: string, locale: string): string {
  if (typeof value !== "number") return String(value);
  if (key === "effective_tax_rate") {
    return `${formatNumber(value, { locale })}%`;
  }
  if (CURRENCY_FIELDS.has(key)) {
    return formatCurrency(value, currency, { locale, maximumFractionDigits: 0 });
  }
  return formatNumber(value, { locale, maximumFractionDigits: 2 });
}

export default function TaxCalculatorClient() {
  const { currency, locale } = useCurrency();
  const [annualIncome, setAnnualIncome] = useState("");
  const [otherDeductions, setOtherDeductions] = useState("");
  const [regime, setRegime] = useState<"new" | "old">("new");
  const [result, setResult] = useState<CalculatorResponse | null>(null);
  const [comparisonResult, setComparisonResult] = useState<CalculatorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [comparisonLoading, setComparisonLoading] = useState(false);
  const [error, setError] = useState("");

  const payload = useMemo(
    () => ({
      annual_income: Number(annualIncome) || 0,
      other_deductions: Number(otherDeductions) || 0,
      regime,
    }),
    [annualIncome, otherDeductions, regime],
  );

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    setComparisonResult(null);

    try {
      const data = await postCalculator("/api/tax", payload);
      setResult(data);

      if (auth?.currentUser) {
        const token = await auth.currentUser.getIdToken();
        await saveCalculation(token, {
          calculator_type: "Income Tax Calculator",
          input_data: payload,
          output_data: data.result,
        });
        toast.success("Calculation complete and saved to your dashboard history.");
      } else {
        toast.success("Calculation complete.");
      }

      const oppositeRegime: "new" | "old" = regime === "new" ? "old" : "new";
      setComparisonLoading(true);
      void (async () => {
        try {
          const comparison = await postCalculator("/api/tax", {
            annual_income: payload.annual_income,
            other_deductions: payload.other_deductions,
            regime: oppositeRegime,
          });
          setComparisonResult(comparison);
        } catch {
          toast.error("Unable to load regime comparison.");
        } finally {
          setComparisonLoading(false);
        }
      })();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to calculate tax";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card p-6 md:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="eyebrow">Tools</p>
          <h1 className="display-tight mt-3 text-3xl">Income Tax Calculator</h1>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-content-secondary">
            Compare FY 2025-26 taxes under the old and new regimes, including cess and rebate impact.
          </p>
        </div>
        <CurrencySelect
          label="Currency"
          className="flex flex-col gap-1.5 text-sm"
          selectClassName="field w-auto"
        />
      </div>

      <form onSubmit={onSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">Annual income</span>
          <input
            type="number"
            min={0}
            step="any"
            placeholder="800000"
            value={annualIncome}
            onChange={(e) => setAnnualIncome(e.target.value)}
            required
            className="field field-mono"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">Other deductions</span>
          <input
            type="number"
            min={0}
            step="any"
            placeholder="150000"
            value={otherDeductions}
            onChange={(e) => setOtherDeductions(e.target.value)}
            required
            className="field field-mono"
          />
        </label>

        <label className="text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">Tax regime</span>
          <select value={regime} onChange={(e) => setRegime(e.target.value as "new" | "old")} className="field">
            <option value="new">New regime (default)</option>
            <option value="old">Old regime</option>
          </select>
        </label>

        <div className="text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">Financial year</span>
          <div className="field flex items-center bg-surface-inset text-content-secondary">FY 2025-26</div>
        </div>

        <div className="md:col-span-2">
          <button type="submit" disabled={loading} className="btn btn-primary">
            {loading ? "Calculating…" : "Calculate"}
          </button>
        </div>
      </form>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      {loading && !result ? (
        <div className="mt-6 space-y-3" role="status" aria-label="Calculating tax">
          <div className="skeleton h-6 w-40" />
          <div className="skeleton h-20 w-full" />
          <div className="skeleton h-16 w-full" />
        </div>
      ) : null}

      {result ? (
        <div className="mt-6 space-y-5 border-t border-line pt-6">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-content-primary">Summary</h2>
            <p className="mt-1 text-sm leading-relaxed text-content-secondary">{result.summary}</p>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-tight text-content-primary">Result</h2>
            <dl className="mt-3 divide-y divide-line rounded-xl border border-line bg-surface-subtle px-4">
              {Object.entries(result.result).map(([key, value]) => (
                <div key={key} className="flex items-start justify-between gap-4 py-2.5">
                  <dt className="text-sm capitalize text-content-secondary">{key.replace(/_/g, " ")}</dt>
                  <dd className="metric text-right text-sm text-content-primary">{formatValue(key, value, currency, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div>
            <h2 className="text-sm font-semibold tracking-tight text-content-primary">Insights</h2>
            <ol className="mt-2 space-y-2">
              {result.insights.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm text-content-secondary">
                  <span className="metric mt-0.5 text-[11px] text-content-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>

          <ChartCard title="Old vs new regime tax comparison">
            {comparisonLoading ? (
              <p className="text-sm text-content-secondary">Loading comparison…</p>
            ) : comparisonResult ? (
              <CompareRegimesChart
                oldRegimeTax={regime === "old" ? (result.result["total_tax"] as number) : (comparisonResult.result["total_tax"] as number)}
                newRegimeTax={regime === "new" ? (result.result["total_tax"] as number) : (comparisonResult.result["total_tax"] as number)}
                currency={currency}
              />
            ) : (
              <p className="text-sm text-content-secondary">Comparison unavailable.</p>
            )}
          </ChartCard>
        </div>
      ) : null}
    </section>
  );
}
