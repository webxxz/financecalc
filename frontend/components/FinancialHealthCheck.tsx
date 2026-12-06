"use client";

import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { trackEvent } from "@/lib/analytics";
import { formatCurrency } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";

type Question = {
  key: "q0" | "q1" | "q2" | "q3" | "q4";
  options: { key: string; route?: string }[];
};

const FHC_COMPLETED_KEY = "fhc_completed";

const QUESTIONS: Question[] = [
  {
    key: "q0",
    options: [
      { key: "loan", route: "/calculators/emi" },
      { key: "savings", route: "/in/calculators/sip" },
      { key: "buyHome", route: "/decide?scenario=rent_vs_buy" },
      { key: "retirement", route: "/decide?scenario=early_retirement" },
      { key: "taxes", route: "/in/calculators/tax" },
    ],
  },
  {
    key: "q1",
    options: [{ key: "under" }, { key: "mid" }, { key: "upper" }, { key: "above" }, { key: "skip" }],
  },
  {
    key: "q2",
    options: [{ key: "none" }, { key: "homeLoan" }, { key: "personalCar" }, { key: "multiple" }],
  },
  {
    key: "q3",
    options: [{ key: "starter" }, { key: "fdPpf" }, { key: "mutualFunds" }, { key: "stocks" }],
  },
  {
    key: "q4",
    options: [
      { key: "reduceDebt" },
      { key: "buyHome35" },
      { key: "buildWealth" },
      { key: "retireEarly" },
      { key: "saveTax" },
    ],
  },
];

export default function FinancialHealthCheck() {
  const t = useTranslations("HealthCheck");
  const { currency, locale } = useCurrency();
  const router = useRouter();
  const [isVisible, setIsVisible] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const completed = window.localStorage.getItem(FHC_COMPLETED_KEY) === "true";
      setIsVisible(!completed);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const activeQuestion = QUESTIONS[currentQuestion];
  const progress = ((currentQuestion + 1) / QUESTIONS.length) * 100;
  const money = (value: number) => formatCurrency(value, currency, { locale, maximumFractionDigits: 0 });

  const optionLabel = (question: Question, optionKey: string) => {
    if (question.key === "q1") {
      switch (optionKey) {
        case "under":
          return t("q1.options.under", { amount: money(50_000) });
        case "mid":
          return t("q1.options.mid", { min: money(50_000), max: money(100_000) });
        case "upper":
          return t("q1.options.upper", { min: money(100_000), max: money(250_000) });
        case "above":
          return t("q1.options.above", { amount: money(250_000) });
        default:
          return t("q1.options.skip");
      }
    }
    return t(`${question.key}.options.${optionKey}`);
  };

  const firstAnswerRoute = useMemo(() => {
    const firstAnswer = answers[0];
    if (!firstAnswer) return "/calculators/emi";
    return QUESTIONS[0].options.find((option) => option.key === firstAnswer)?.route ?? "/calculators/emi";
  }, [answers]);

  const onSelect = (optionKey: string) => {
    setAnswers((prev) => ({ ...prev, [currentQuestion]: optionKey }));
  };

  const onBack = () => {
    setCurrentQuestion((prev) => Math.max(0, prev - 1));
  };

  const onGetRecommendation = () => {
    window.localStorage.setItem(FHC_COMPLETED_KEY, "true");
    setIsVisible(false);
    trackEvent("quiz_completed");
    router.push(firstAnswerRoute);
  };

  if (!isVisible) return null;

  return (
    <section className="card p-6 md:p-8">
      <p className="eyebrow">{t("eyebrow")}</p>
      <h2 className="display-tight mt-2 text-2xl">{t("heading")}</h2>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
          <span>{t("questionOf", { current: currentQuestion + 1, total: QUESTIONS.length })}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-surface-inset">
          <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <h3 className="display-tight text-xl">{t(`${activeQuestion.key}.prompt`)}</h3>

        <div className="grid gap-2">
          {activeQuestion.options.map((option) => {
            const isSelected = answers[currentQuestion] === option.key;
            return (
              <button
                key={option.key}
                type="button"
                onClick={() => onSelect(option.key)}
                aria-pressed={isSelected}
                className={`rounded-lg border px-4 py-3 text-left text-sm transition-colors ${
                  isSelected
                    ? "border-accent bg-accent-soft text-content-primary"
                    : "border-line bg-surface text-content-secondary hover:border-line-strong hover:text-content-primary"
                }`}
              >
                {optionLabel(activeQuestion, option.key)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between">
        <button type="button" onClick={onBack} disabled={currentQuestion === 0} className="btn btn-secondary btn-sm">
          {t("back")}
        </button>

        {currentQuestion === QUESTIONS.length - 1 ? (
          <button
            type="button"
            onClick={onGetRecommendation}
            disabled={!answers[currentQuestion]}
            className="btn btn-primary btn-sm"
          >
            {t("seeRecommendation")}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCurrentQuestion((prev) => Math.min(QUESTIONS.length - 1, prev + 1))}
            disabled={!answers[currentQuestion]}
            className="btn btn-primary btn-sm"
          >
            {t("next")}
          </button>
        )}
      </div>
    </section>
  );
}
