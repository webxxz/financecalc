"use client";

import { useState } from "react";
import { toast } from "sonner";

import { postCalculator } from "@/lib/api";
import { CURRENCIES, formatCurrency, formatNumber } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";

type ConvertResult = {
  converted_amount: number;
  exchange_rate: number;
  from_currency: string;
  to_currency: string;
  last_updated: string;
};

export default function CurrencyConverterClient() {
  const { locale } = useCurrency();
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState<ConvertResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const onSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const onConvert = async () => {
    const parsedAmount = Number(amount);
    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      const message = "Enter a valid amount greater than 0.";
      setError(message);
      toast.error(message);
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await postCalculator("/api/currency-convert", {
        amount: parsedAmount,
        from_currency: fromCurrency,
        to_currency: toCurrency,
      });
      setResult(response.result as ConvertResult);
      toast.success("Conversion complete.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to convert currency";
      setError(message);
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="card p-6 md:p-8">
      <p className="eyebrow">Tools</p>
      <h1 className="display-tight mt-3 text-3xl">Currency Converter</h1>
      <p className="mt-2 text-sm leading-relaxed text-content-secondary">
        Convert between 150+ currencies using live exchange rates.
      </p>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_auto_1fr] md:items-end">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">From currency</span>
          <select
            value={fromCurrency}
            onChange={(event) => setFromCurrency(event.target.value)}
            className="field"
          >
            {CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code} — {currency.name}
              </option>
            ))}
          </select>
        </label>

        <button type="button" onClick={onSwap} className="btn btn-secondary md:mb-0" aria-label="Swap currencies">
          ⇄
        </button>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">To currency</span>
          <select
            value={toCurrency}
            onChange={(event) => setToCurrency(event.target.value)}
            className="field"
          >
            {CURRENCIES.map((currency) => (
              <option key={currency.code} value={currency.code}>
                {currency.code} — {currency.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-content-primary">Amount</span>
          <input
            type="number"
            min={0}
            step="any"
            value={amount}
            onChange={(event) => setAmount(event.target.value)}
            className="field field-mono"
          />
        </label>
        <button type="button" onClick={onConvert} disabled={loading} className="btn btn-primary">
          {loading ? "Converting…" : "Convert"}
        </button>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      {result ? (
        <div className="mt-6 rounded-xl border border-line bg-surface-subtle p-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">Result</p>
          <p className="metric mt-2 text-2xl font-medium text-content-primary">
            {formatCurrency(Number(amount), result.from_currency, { locale })} ={" "}
            {formatCurrency(result.converted_amount, result.to_currency, { locale })}
          </p>
          <dl className="mt-4 grid gap-2 border-t border-line pt-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-content-muted">Exchange rate</dt>
              <dd className="metric mt-0.5 text-content-primary">
                1 {result.from_currency} ={" "}
                {formatNumber(result.exchange_rate, { locale, maximumFractionDigits: 6 })} {result.to_currency}
              </dd>
            </div>
            <div>
              <dt className="text-content-muted">Last updated</dt>
              <dd className="metric mt-0.5 text-content-primary">{new Date(result.last_updated).toLocaleString(locale)}</dd>
            </div>
          </dl>
        </div>
      ) : null}

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
        Rates are indicative — use for reference only
      </p>
    </section>
  );
}
