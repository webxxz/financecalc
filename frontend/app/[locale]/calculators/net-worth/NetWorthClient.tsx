"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";

import { postCalculator, type CalculatorResponse } from "@/lib/api";
import { formatCurrency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import CurrencySelect from "@/components/CurrencySelect";

type FieldConfig = { key: string; label: string };

const ASSET_FIELDS: FieldConfig[] = [
  { key: "cash_and_savings", label: "Cash and savings" },
  { key: "investments", label: "Investments — stocks, funds, deposits" },
  { key: "property_value", label: "Property value" },
  { key: "vehicle_value", label: "Vehicle value" },
  { key: "other_assets", label: "Other assets" },
];

const LIABILITY_FIELDS: FieldConfig[] = [
  { key: "home_loan_outstanding", label: "Home loan outstanding" },
  { key: "personal_loan_outstanding", label: "Personal loan outstanding" },
  { key: "car_loan_outstanding", label: "Car loan outstanding" },
  { key: "credit_card_debt", label: "Credit card debt" },
  { key: "other_liabilities", label: "Other liabilities" },
];

function toNumber(value: string): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
}

export default function NetWorthClient() {
  const { currency, locale } = useCurrency();
  const money = (value: number) => formatCurrency(value, currency, { locale, maximumFractionDigits: 0 });
  const [values, setValues] = useState<Record<string, string>>(
    Object.fromEntries([...ASSET_FIELDS, ...LIABILITY_FIELDS].map((field) => [field.key, "0"])),
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [response, setResponse] = useState<CalculatorResponse | null>(null);

  const totals = useMemo(() => {
    const totalAssets = ASSET_FIELDS.reduce((sum, field) => sum + toNumber(values[field.key] ?? "0"), 0);
    const totalLiabilities = LIABILITY_FIELDS.reduce((sum, field) => sum + toNumber(values[field.key] ?? "0"), 0);
    const netWorth = totalAssets - totalLiabilities;
    const ratio = totalAssets > 0 ? (totalLiabilities / totalAssets) * 100 : 0;
    return { totalAssets, totalLiabilities, netWorth, ratio };
  }, [values]);

  const onGetAnalysis = async () => {
    setLoading(true);
    setError("");
    try {
      const payload = Object.fromEntries(Object.entries(values).map(([key, value]) => [key, toNumber(value)]));
      const data = await postCalculator("/api/net-worth", payload);
      setResponse(data);
      toast.success("Analysis generated.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to analyze net worth";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card p-6 md:p-8">
      <p className="eyebrow">Tools</p>
      <h1 className="display-tight mt-3 text-3xl">Net Worth Calculator</h1>
      <p className="mt-2 text-sm leading-relaxed text-content-secondary">
        Add your assets and liabilities to see net worth and debt-to-asset ratio in real time.
      </p>
      <div className="mt-4">
        <CurrencySelect />
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <div className="card-subtle space-y-3 p-4">
          <h2 className="text-sm font-semibold tracking-tight text-content-primary">Assets</h2>
          {ASSET_FIELDS.map((field) => (
            <label key={field.key} className="block text-sm">
              <span className="mb-1 block font-medium text-content-secondary">{field.label}</span>
              <input
                type="number"
                min={0}
                step="any"
                value={values[field.key] ?? "0"}
                onChange={(event) => setValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                className="field field-mono"
              />
            </label>
          ))}
        </div>

        <div className="card-subtle space-y-3 p-4">
          <h2 className="text-sm font-semibold tracking-tight text-content-primary">Liabilities</h2>
          {LIABILITY_FIELDS.map((field) => (
            <label key={field.key} className="block text-sm">
              <span className="mb-1 block font-medium text-content-secondary">{field.label}</span>
              <input
                type="number"
                min={0}
                step="any"
                value={values[field.key] ?? "0"}
                onChange={(event) => setValues((prev) => ({ ...prev, [field.key]: event.target.value }))}
                className="field field-mono"
              />
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-line bg-surface-inset p-5">
        <p className="eyebrow">Live calculation</p>
        <p className="metric mt-2 text-3xl font-medium text-content-primary">{money(totals.netWorth)}</p>
        <p className="mt-1 text-sm text-content-secondary">Net worth</p>
        <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-content-muted">Total assets</dt>
            <dd className="metric mt-0.5 text-content-primary">{money(totals.totalAssets)}</dd>
          </div>
          <div>
            <dt className="text-content-muted">Total liabilities</dt>
            <dd className="metric mt-0.5 text-content-primary">{money(totals.totalLiabilities)}</dd>
          </div>
          <div>
            <dt className="text-content-muted">Debt-to-asset ratio</dt>
            <dd className="metric mt-0.5 text-content-primary">{totals.ratio.toFixed(2)}%</dd>
          </div>
        </dl>
      </div>

      <div className="mt-5">
        <button type="button" onClick={onGetAnalysis} disabled={loading} className="btn btn-primary">
          {loading ? "Analyzing…" : "Get full analysis"}
        </button>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      {response ? (
        <div className="mt-6 space-y-4 border-t border-line pt-6">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-content-primary">Summary</h2>
            <p className="mt-1 text-sm leading-relaxed text-content-secondary">{response.summary}</p>
          </div>
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-content-primary">Insights</h2>
            <ol className="mt-2 space-y-2">
              {response.insights.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm text-content-secondary">
                  <span className="metric mt-0.5 text-[11px] text-content-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      ) : null}
    </section>
  );
}
