"use client";

import dynamic from "next/dynamic";
import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { askAssistant, postCalculator, saveCalculation, type CalculatorResponse } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { formatCurrency, formatNumber } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import { auth } from "@/lib/firebase-client";
import { useUsage } from "@/lib/usage-context";
import ChartCard from "@/components/ChartCard";
import CurrencySelect from "@/components/CurrencySelect";

const EmiBreakdownChart = dynamic(() => import("@/components/charts/EmiBreakdownChart"), { ssr: false });
const GrowthLineChart = dynamic(() => import("@/components/charts/GrowthLineChart"), { ssr: false });
const YearlyBreakdownTable = dynamic(() => import("@/components/charts/YearlyBreakdownTable"), { ssr: false });
const ExportPDFButton = dynamic(() => import("@/components/ExportPDFButton"), { ssr: false });
const ShareResult = dynamic(() => import("@/components/ShareResult"), { ssr: false });

type FieldConfig = {
  name: string;
  label: string;
  type?: "number" | "text";
  placeholder?: string;
  min?: number;
  max?: number;
  step?: number;
  showSlider?: boolean;
  defaultValue?: number;
};

type CalculatorUIProps = {
  title: string;
  description: string;
  endpoint:
    | "/api/apr"
    | "/api/balance-transfer"
    | "/api/break-even"
    | "/api/budget"
    | "/api/cagr"
    | "/api/car-loan"
    | "/api/compound-interest"
    | "/api/credit-card-payoff"
    | "/api/currency-convert"
    | "/api/credit-utilization"
    | "/api/cash-runway"
    | "/api/debt-consolidation"
    | "/api/debt-payoff"
    | "/api/dscr"
    | "/api/life-cover"
    | "/api/dividend-reinvestment"
    | "/api/emergency-fund"
    | "/api/emi"
    | "/api/freelance-rate"
    | "/api/extra-payment"
    | "/api/fd"
    | "/api/home-loan-eligibility"
    | "/api/inflation"
    | "/api/investment-growth"
    | "/api/loan-comparison"
    | "/api/loan-interest-rate"
    | "/api/loan-tenure"
    | "/api/mortgage"
    | "/api/overtime-pay"
    | "/api/mortgage-affordability"
    | "/api/rent-vs-buy"
    | "/api/rental-cash-flow"
    | "/api/rental-yield"
    | "/api/mortgage-refinance"
    | "/api/net-worth"
    | "/api/ppf"
    | "/api/rd"
    | "/api/retirement-corpus"
    | "/api/retirement-withdrawal"
    | "/api/roi"
    | "/api/salary-hourly"
    | "/api/savings-goal"
    | "/api/sip"
    | "/api/swp"
    | "/api/tax";
  fields: FieldConfig[];
  primaryMetric?: string;
};

const MAX_SUMMARY_LENGTH = 600;
const MONEY_FIELDS = new Set([
  "annual_contribution",
  "annual_income",
  "car_price",
  "cash_and_savings",
  "cess",
  "current_amount",
  "annual_property_tax",
  "annual_home_insurance",
  "current_savings",
  "credit_card_debt",
  "deductions",
  "debt_1_balance",
  "debt_2_balance",
  "debt_3_balance",
  "estimated_returns",
  "estimated_tax",
  "future_value",
  "future_equivalent",
  "gross_income",
  "funded_surplus",
  "funding_gap",
  "home_loan_outstanding",
  "initial_investment",
  "investments",
  "investment_gain",
  "monthly_income",
  "monthly_contribution",
  "monthly_payment",
  "payment_needed_for_36_month_payoff",
  "required_nest_egg",
  "sustainable_annual_withdrawal_from_current",
  "sustainable_monthly_withdrawal_from_current",
  "total_amount_paid",
  "total_contributed",
  "total_interest_paid",
  "future_value_contributions",
  "future_value_current_savings",
  "loan_principal",
  "monthly_emi",
  "monthly_home_insurance",
  "monthly_investment",
  "monthly_mortgage_payment",
  "monthly_emi_at_max",
  "monthly_property_tax",
  "net_income_after_tax",
  "net_worth",
  "other_assets",
  "other_liabilities",
  "personal_loan_outstanding",
  "property_value",
  "recommended_down_payment",
  "recommended_needs",
  "recommended_savings",
  "recommended_wants",
  "savings",
  "snowball_total_interest",
  "spending_gap",
  "max_eligible_loan",
  "max_property_value",
  "maturity_amount",
  "monthly_take_home",
  "needs",
  "needs_difference",
  "total_assets",
  "total_liabilities",
  "todays_purchasing_power",
  "total_debt",
  "avalanche_total_interest",
  "avalanche_saves",
  "projected_retirement_corpus",
  "property_price",
  "target_amount",
  "tax_before_cess",
  "tax_saved_80c",
  "taxable_income",
  "total_deposited",
  "total_interest",
  "total_invested",
  "total_monthly_housing_cost",
  "total_payment",
  "total_tax",
  "converted_amount",
  "loan_amount_a",
  "loan_amount_b",
  "emi_a",
  "emi_b",
  "total_payment_a",
  "total_payment_b",
  "total_interest_a",
  "total_interest_b",
  "monthly_difference",
  "total_cost_difference",
  "new_monthly_payment",
  "new_total_interest",
  "interest_saved",
  "total_paid",
  "new_total_paid",
  "upfront_fees",
  "net_proceeds",
  "total_cost",
  "monthly_debts",
  "max_monthly_housing_payment",
  "max_loan",
  "max_property_price",
  "estimated_total_interest",
  "absolute_gain",
  "total_value",
  "net_profit",
  "total_dividends",
  "annual_dividend_income",
  "total_gain",
  "current_monthly_expenses",
  "future_monthly_expenses",
  "future_annual_expenses",
  "required_corpus",
  "monthly_withdrawal",
  "total_withdrawn",
  "total_interest_earned",
  "annual_salary",
  "hourly_rate",
  "daily_rate",
  "weekly_income",
  "monthly_income",
  "overtime_hourly_rate",
  "regular_pay",
  "overtime_pay",
  "total_weekly_pay",
  "regular_annual_pay",
  "overtime_annual_pay",
  "total_annual_pay",
  "annual_revenue_needed",
  "monthly_revenue_needed",
  "effective_take_home_rate",
  "target_fund",
  "gap",
  "excess",
  "monthly_contribution",
  "total_contributions",
  "interest_earned",
  "current_savings_future_value",
  "monthly_mortgage_payment",
  "total_rent_paid",
  "total_ownership_paid",
  "loan_balance_after",
  "home_value_after",
  "equity_built",
  "net_cost_of_buying",
  "difference",
  "annual_rent",
  "effective_annual_rent",
  "net_operating_income",
  "monthly_cash_flow",
  "effective_monthly_rent",
  "net_monthly_cash_flow",
  "annual_cash_flow",
  "total_credit_limit",
  "total_balance",
  "target_balance",
  "amount_to_reduce",
  "available_credit",
  "transferred_balance",
  "monthly_payment",
  "interest_current",
  "interest_promo",
  "interest_saved",
  "monthly_payment_new",
  "current_total_interest",
  "consolidation_total_interest",
  "monthly_savings",
  "consolidation_loan_amount",
  "break_even_revenue",
  "contribution_margin",
  "net_burn",
  "surplus_after_debt",
  "monthly_debt_service",
  "annual_debt_service",
  "income_replacement",
  "total_obligations",
  "total_resources",
  "coverage_gap",
]);
const PERCENT_FIELDS = new Set([
  "apr_percent",
  "nominal_apr_percent",
  "fee_impact_percent",
  "dti_used_percent",
  "down_payment_percent",
  "cagr_percent",
  "roi_percent",
  "dividend_yield_percent",
  "safe_withdrawal_rate",
  "gross_yield_percent",
  "net_yield_percent",
  "expense_ratio_percent",
  "current_utilization_percent",
  "target_utilization_percent",
  "contribution_margin_percent",
]);
const SUFFIX_FIELDS: Record<string, string> = {
  base_months: " months",
  new_months: " months",
  months_saved: " months",
  months_sustained: " months",
  years_sustained: " years",
  working_hours_per_year: " hours",
  billable_hours_per_year: " hours",
  months_covered: " months",
  months: " months",
  payback_years: " years",
  months_current: " months",
  months_promo: " months",
  break_even_units: " units",
  runway_months: " months",
};
const EXCLUDED_FROM_TABLE = new Set(["yearly_schedule", "yearly_growth", "yearly_comparison"]);
const SESSION_STORAGE_PREFIX = "fc_calc_";
const LIVE_UPDATE_DELAY_MS = 450;
const MAX_PARAM_LENGTH = 64;

function toPayload(values: Record<string, string>): Record<string, number | string> {
  const converted: Record<string, number | string> = {};
  for (const [key, value] of Object.entries(values)) {
    if (value.trim() === "") continue;
    const numeric = Number(value);
    converted[key] = Number.isFinite(numeric) ? numeric : value;
  }
  return converted;
}

function buildUrlWithValues(fields: FieldConfig[], values: Record<string, string>): string | undefined {
  if (typeof window === "undefined") return undefined;
  const url = new URL(window.location.href);
  for (const field of fields) {
    const raw = values[field.name]?.trim();
    if (raw) url.searchParams.set(field.name, raw);
    else url.searchParams.delete(field.name);
  }
  return url.toString();
}

function readSavedCalculation(
  endpoint: string,
  fields: FieldConfig[]
): { values: Record<string, string>; result: CalculatorResponse } | null {
  try {
    const raw = window.sessionStorage.getItem(`${SESSION_STORAGE_PREFIX}${endpoint}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { values?: unknown; result?: unknown };
    if (typeof parsed.values !== "object" || parsed.values === null) return null;
    const savedValues = parsed.values as Record<string, unknown>;
    const values: Record<string, string> = {};
    for (const field of fields) {
      const value = savedValues[field.name];
      if (typeof value === "string" || typeof value === "number") values[field.name] = String(value).slice(0, MAX_PARAM_LENGTH);
    }
    if (Object.keys(values).length !== fields.length) return null;
    const candidate = parsed.result as Partial<CalculatorResponse> | undefined;
    if (
      !candidate ||
      typeof candidate !== "object" ||
      typeof candidate.result !== "object" ||
      candidate.result === null ||
      typeof candidate.summary !== "string" ||
      !Array.isArray(candidate.insights)
    ) {
      return null;
    }
    return { values, result: candidate as CalculatorResponse };
  } catch {
    return null;
  }
}

const PRIMARY_METRICS = [
  "monthly_emi",
  "monthly_mortgage_payment",
  "monthly_payment",
  "monthly_emi_at_max",
  "net_worth",
  "maturity_amount",
  "future_value",
  "projected_retirement_corpus",
  "required_nest_egg",
  "sustainable_monthly_withdrawal_from_current",
  "net_income_after_tax",
  "total_tax",
  "max_eligible_loan",
  "max_property_value",
  "total_debt",
  "converted_amount",
  "payment_needed_for_36_month_payoff",
  "total_interest",
  "total_amount_paid",
  "total_deposited",
  "total_invested",
  "savings",
  "funding_gap",
];

function humanize(key: string): string {
  const words = key.replace(/_/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function formatFieldValue(key: string, value: unknown, currency: string, locale: string): string {
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value !== "number") return String(value);
  const normalizedKey = key.toLowerCase();

  if (PERCENT_FIELDS.has(normalizedKey)) {
    return `${formatNumber(value, { locale, maximumFractionDigits: 2 })}%`;
  }
  const suffix = SUFFIX_FIELDS[normalizedKey];
  if (suffix) {
    return `${formatNumber(value, { locale, maximumFractionDigits: 1 })}${suffix}`;
  }
  if (MONEY_FIELDS.has(normalizedKey)) {
    return formatCurrency(value, currency, { locale, maximumFractionDigits: 2 });
  }
  return formatNumber(value, { locale, maximumFractionDigits: 2 });
}

export default function CalculatorUI({
  title,
  description,
  endpoint,
  fields,
  primaryMetric,
}: CalculatorUIProps) {
  const defaultValues = useMemo(
    () =>
      Object.fromEntries(
        fields
          .filter((field) => field.defaultValue !== undefined)
          .map((field) => [field.name, String(field.defaultValue)])
      ),
    [fields]
  );
  const [values, setValues] = useState<Record<string, string>>(defaultValues);
  const [result, setResult] = useState<CalculatorResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [assistant, setAssistant] = useState<CalculatorResponse | null>(null);
  const [assistantLoading, setAssistantLoading] = useState(false);
  const { currency, locale } = useCurrency();
  const { consumeAIQuery } = useUsage();
  const requestSequence = useRef(0);
  const lastCalculatedPayload = useRef("");
  const initialized = useRef(false);

  const payload = useMemo(() => toPayload(values), [values]);
  const shareUrl = useMemo(() => buildUrlWithValues(fields, values), [fields, values]);

  const runCalculation = useCallback(
    async (
      inputValues: Record<string, string>,
      options: { notify: boolean; track: boolean; save: boolean }
    ) => {
      const requestPayload = toPayload(inputValues);
      lastCalculatedPayload.current = JSON.stringify(requestPayload);
      const sequence = ++requestSequence.current;
      setLoading(true);
      setError("");
      if (options.notify) setAssistant(null);

      try {
        const data = await postCalculator(endpoint, requestPayload);
        if (sequence !== requestSequence.current) return;
        setResult(data);
        if (options.track) {
          trackEvent("calculator_used", {
            calculator_type: title,
            currency,
          });
        }
        try {
          window.sessionStorage.setItem(
            `${SESSION_STORAGE_PREFIX}${endpoint}`,
            JSON.stringify({ values: inputValues, result: data })
          );
        } catch {
          // Session persistence is best-effort.
        }
        const nextUrl = buildUrlWithValues(fields, inputValues);
        if (nextUrl) window.history.replaceState(window.history.state, "", nextUrl);

        if (options.save && auth?.currentUser) {
          try {
            const token = await auth.currentUser.getIdToken();
            await saveCalculation(token, {
              calculator_type: title,
              input_data: requestPayload,
              output_data: data.result,
            });
            if (options.notify) toast.success("Calculation complete and saved to your dashboard history.");
          } catch {
            if (options.notify) toast.success("Calculation complete.");
          }
        } else if (options.notify) {
          toast.success("Calculation complete.");
        }
      } catch (err) {
        if (sequence !== requestSequence.current) return;
        const message = err instanceof Error ? err.message : "Unable to calculate";
        setError(message);
        if (options.notify) toast.error(message);
      } finally {
        if (sequence === requestSequence.current) setLoading(false);
      }
    },
    [currency, endpoint, fields, title]
  );

  useEffect(() => {
    if (initialized.current) return;
    const timer = window.setTimeout(() => {
      if (initialized.current) return;
      initialized.current = true;
      const params = new URLSearchParams(window.location.search);
      const fromUrl: Record<string, string> = {};
      for (const field of fields) {
        const value = params.get(field.name);
        if (value !== null && value.length <= MAX_PARAM_LENGTH) fromUrl[field.name] = value;
      }

      if (Object.keys(fromUrl).length > 0) {
        const merged = { ...defaultValues, ...fromUrl };
        setValues(merged);
        const complete = fields.every((field) => (merged[field.name] ?? "").trim() !== "");
        if (complete) {
          void runCalculation(merged, { notify: false, track: false, save: false });
        }
        return;
      }

      const saved = readSavedCalculation(endpoint, fields);
      if (saved) {
        lastCalculatedPayload.current = JSON.stringify(toPayload(saved.values));
        setValues(saved.values);
        setResult(saved.result);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, [defaultValues, endpoint, fields, runCalculation]);

  useEffect(() => {
    if (!result || loading) return;
    if (!fields.every((field) => (values[field.name] ?? "").trim() !== "")) return;
    const payloadKey = JSON.stringify(payload);
    if (payloadKey === lastCalculatedPayload.current) return;
    const timer = window.setTimeout(() => {
      void runCalculation(values, { notify: false, track: false, save: false });
    }, LIVE_UPDATE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [fields, loading, payload, result, runCalculation, values]);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    await runCalculation(values, { notify: true, track: true, save: true });
  };

  const onAskAssistant = async () => {
    if (!result) return;
    if (!consumeAIQuery()) {
      const message = "AI free limit reached. Upgrade to Pro for unlimited AI usage.";
      setError(message);
      toast.error(message);
      return;
    }
    setAssistantLoading(true);
    setAssistant(null);
    setError("");
    try {
      const inputSummary = JSON.stringify(payload).slice(0, MAX_SUMMARY_LENGTH);
      const outputSummary = JSON.stringify(result.result).slice(0, MAX_SUMMARY_LENGTH);
      const aiQuery = `Explain this ${title} result in plain language and suggest next steps. Input summary: ${inputSummary}. Output summary: ${outputSummary}.`;
      const response = await askAssistant(aiQuery);
      setAssistant(response);
      toast.success("AI explanation ready.");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to get AI explanation";
      setError(message);
      toast.error(message);
    } finally {
      setAssistantLoading(false);
    }
  };

  const growthData =
    result && Array.isArray(result.result["yearly_growth"])
      ? (result.result["yearly_growth"] as Array<{
          year: number;
          invested: number;
          value: number;
        }>)
      : null;

  const scheduleData =
    result && Array.isArray(result.result["yearly_schedule"])
      ? (result.result["yearly_schedule"] as Array<{
          year: number;
          principal_paid: number;
          interest_paid: number;
          balance: number;
        }>)
      : null;
  const totalInterest =
    typeof result?.result["total_interest"] === "number" ? result.result["total_interest"] : undefined;
  const totalPayment =
    typeof result?.result["total_payment"] === "number" ? result.result["total_payment"] : undefined;
  const showEmiChart =
    typeof result?.result["monthly_emi"] === "number" && totalInterest !== undefined && totalPayment !== undefined;
  const emiChartData = showEmiChart ? { principal: totalPayment - totalInterest, totalInterest } : null;

  const numericEntries = result
    ? Object.entries(result.result).filter(
        ([key, value]) =>
          !EXCLUDED_FROM_TABLE.has(key) && (typeof value === "number" || typeof value === "string" || typeof value === "boolean")
      )
    : [];

  const primaryKey =
    primaryMetric && result?.result[primaryMetric] !== undefined
      ? primaryMetric
      : numericEntries.length > 0
        ? PRIMARY_METRICS.find((key) => numericEntries.some(([entryKey]) => entryKey === key)) ?? numericEntries[0][0]
        : null;
  const primaryValue = primaryKey ? result?.result[primaryKey] : undefined;
  const secondaryEntries = numericEntries.filter(([key]) => key !== primaryKey);

  const hasCharts = Boolean(emiChartData || growthData?.length || scheduleData?.length);

  return (
    <section className="card overflow-hidden">
      <header className="flex flex-wrap items-start justify-between gap-5 border-b border-line p-6 md:p-8">
        <div className="max-w-xl">
          <p className="eyebrow">Calculator</p>
          <h1 className="display-tight mt-3 text-3xl md:text-4xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-content-secondary">{description}</p>
        </div>
        <CurrencySelect />
      </header>

      <div className="grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <div className="border-b border-line p-6 md:p-8 lg:border-b-0 lg:border-r">
          <div className="lg:sticky lg:top-24">
            <form onSubmit={onSubmit} className="grid gap-5">
              {fields.map((field) => {
                const sliderEnabled = field.showSlider && field.type !== "text";
                const currentValue = values[field.name] ?? "";
                const sliderDefaultValue = field.min !== undefined ? String(field.min) : "";
                const sliderValue = currentValue === "" ? sliderDefaultValue : currentValue;

                return (
                  <div key={field.name} className="text-sm">
                    <label htmlFor={`${field.name}-input`} className="mb-1.5 block font-medium text-content-primary">
                      {field.label}
                    </label>
                    <input
                      id={`${field.name}-input`}
                      type={field.type || "number"}
                      min={field.min}
                      max={field.max}
                      step={field.step ?? "any"}
                      placeholder={field.placeholder}
                      value={sliderEnabled ? sliderValue : currentValue}
                      onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                      required
                      className="field field-mono"
                    />
                    {sliderEnabled ? (
                      <div className="mt-2.5">
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="text-xs text-content-muted">Drag to adjust</span>
                          <span className="chip font-mono text-[11px]">{sliderValue}</span>
                        </div>
                        <input
                          id={`${field.name}-slider`}
                          type="range"
                          min={field.min}
                          max={field.max}
                          step={field.step ?? "any"}
                          value={sliderValue}
                          onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                          aria-label={`${field.label} value`}
                          className="w-full accent-[var(--accent)]"
                        />
                      </div>
                    ) : null}
                  </div>
                );
              })}

              <button type="submit" disabled={loading} className="btn btn-primary mt-1 w-full">
                {loading ? "Calculating…" : "Calculate"}
              </button>
              <p className="text-xs leading-relaxed text-content-muted">
                Your inputs stay in this session. Results refresh live as you adjust them, and the link updates so you
                can share or bookmark the exact scenario.
              </p>
            </form>
          </div>
        </div>

        <div className="bg-surface-subtle/50 p-6 md:p-8" aria-live="polite" aria-busy={loading}>
          {error ? (
            <p role="alert" className="mb-4 rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
              {error}
            </p>
          ) : null}

          {!result && !loading ? (
            <div className="flex min-h-[22rem] flex-col items-center justify-center rounded-xl border border-dashed border-line-strong bg-surface/60 p-8 text-center">
              <span className="font-serif text-4xl leading-none text-accent">ƒ</span>
              <p className="mt-4 text-base font-medium text-content-primary">Your numbers land here</p>
              <p className="mt-1.5 max-w-xs text-sm leading-relaxed text-content-secondary">
                Fill in the inputs and calculate to get a primary figure, a full breakdown, and a plain-language
                explanation.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2">
                <span className="chip">Summary</span>
                <span className="chip">Breakdown</span>
                <span className="chip">Insights</span>
                <span className="chip">Charts</span>
              </div>
            </div>
          ) : null}

          {loading && !result ? (
            <div className="space-y-4" role="status" aria-label="Calculating">
              <div className="skeleton h-3 w-24" />
              <div className="skeleton h-14 w-2/3" />
              <div className="skeleton h-4 w-full" />
              <div className="skeleton h-4 w-5/6" />
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="skeleton h-20" />
                <div className="skeleton h-20" />
                <div className="skeleton h-20" />
                <div className="skeleton h-20" />
              </div>
            </div>
          ) : null}

          {result ? (
            <div className="animate-rise space-y-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <p className="eyebrow">{loading ? "Refreshing result" : "Primary result"}</p>
                  </div>
                  <ExportPDFButton
                    title={title}
                    inputs={payload as Record<string, unknown>}
                    result={result}
                    currency={currency}
                  />
                </div>
                {primaryKey ? (
                  <>
                    <p className="metric mt-3 break-words text-[clamp(2rem,4vw,2.75rem)] font-medium leading-tight text-content-primary">
                      {formatFieldValue(primaryKey, primaryValue, currency, locale)}
                    </p>
                    <p className="mt-1 text-sm text-content-secondary">{humanize(primaryKey)}</p>
                  </>
                ) : null}
                <p className="mt-4 border-l-2 border-accent pl-4 text-sm leading-relaxed text-content-secondary">
                  {result.summary}
                </p>
              </div>

              {secondaryEntries.length > 0 ? (
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-content-primary">Full breakdown</h2>
                  <dl className="mt-3 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
                    {secondaryEntries.map(([key, value]) => (
                      <div key={key} className="bg-surface px-4 py-3.5">
                        <dt className="text-xs text-content-muted">{humanize(key)}</dt>
                        <dd className="metric mt-1 break-words text-sm font-medium text-content-primary">
                          {formatFieldValue(key, value, currency, locale)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {result.insights.length > 0 ? (
                <div>
                  <h2 className="text-sm font-semibold tracking-tight text-content-primary">What this means</h2>
                  <ol className="mt-3 grid gap-3">
                    {result.insights.map((item, i) => (
                      <li key={item} className="flex gap-3 text-sm leading-relaxed text-content-secondary">
                        <span className="metric mt-0.5 shrink-0 text-[11px] text-accent">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div className="border-t border-line pt-5">
                <ShareResult title={`${title} Result`} summary={result.summary} url={shareUrl} />
              </div>

              {hasCharts ? (
                <div className="space-y-4">
                  <h2 className="text-sm font-semibold tracking-tight text-content-primary">Breakdown</h2>

                  {emiChartData ? (
                    <ChartCard title="Payment breakdown">
                      <EmiBreakdownChart
                        principal={emiChartData.principal}
                        totalInterest={emiChartData.totalInterest}
                        currency={currency}
                      />
                    </ChartCard>
                  ) : null}

                  {endpoint === "/api/car-loan" &&
                  typeof result.result["monthly_emi"] === "number" &&
                  typeof result.result["total_interest_paid"] === "number" ? (
                    <ChartCard title="Car loan payment breakdown">
                      <EmiBreakdownChart
                        principal={result.result["loan_amount"] as number}
                        totalInterest={result.result["total_interest_paid"] as number}
                        currency={currency}
                      />
                    </ChartCard>
                  ) : null}

                  {growthData && growthData.length > 0 ? (
                    <ChartCard title="Year-by-year growth">
                      <GrowthLineChart data={growthData} currency={currency} />
                    </ChartCard>
                  ) : null}

                  {scheduleData && scheduleData.length > 0 ? (
                    <ChartCard title="Amortisation schedule">
                      <YearlyBreakdownTable rows={scheduleData} currency={currency} />
                    </ChartCard>
                  ) : null}
                </div>
              ) : null}

              <div id="ai-assistant" className="rounded-xl border border-accent/20 bg-accent-soft/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="eyebrow text-accent-ink">Assistant</p>
                    <h2 className="mt-1.5 text-base font-semibold text-content-primary">Ask AI about this result</h2>
                  </div>
                  <button
                    type="button"
                    onClick={onAskAssistant}
                    disabled={assistantLoading}
                    className="btn btn-secondary btn-sm"
                  >
                    {assistantLoading ? "Asking…" : "Explain this result"}
                  </button>
                </div>
                {assistant ? (
                  <div className="mt-4 space-y-2 border-t border-accent/15 pt-4 text-sm">
                    <p className="leading-relaxed text-content-secondary">{assistant.summary}</p>
                    <ul className="grid gap-1.5">
                      {assistant.insights.map((item) => (
                        <li key={item} className="flex gap-2 leading-relaxed text-content-secondary">
                          <span className="mt-1.5 size-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="mt-2 text-sm text-content-secondary">
                    One free query turns this breakdown into a plain-language answer and suggested next steps.
                  </p>
                )}
              </div>

              <div className="rounded-xl border border-line bg-surface p-4">
                <p className="eyebrow">Partner suggestion</p>
                <p className="mt-1.5 text-sm leading-relaxed text-content-secondary">
                  Compare loan offers, rates, and processing fees from lending partners before finalizing your decision.
                </p>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
