"use client";

import { Link } from "@/i18n/navigation";
import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { trackEvent } from "@/lib/analytics";
import { createGoal, deleteGoal, getUserDashboard, updateGoal, type GoalPayload } from "@/lib/api";
import { formatCurrency as formatMoney } from "@/lib/currency";
import { useCurrency } from "@/lib/currency-context";
import { auth } from "@/lib/firebase-client";

type Goal = GoalPayload & { id: string };

const GOAL_TEMPLATES = [
  {
    title: "Buy a home",
    calculatorHref: "/decide",
    calculatorLabel: "Ask the Decision Lab",
    placeholder_amount: 5000000,
  },
  {
    title: "Build retirement corpus",
    calculatorHref: "/decide",
    calculatorLabel: "Ask the Decision Lab",
    placeholder_amount: 10000000,
  },
  {
    title: "Pay off a loan",
    calculatorHref: "/calculators/emi",
    calculatorLabel: "Try the EMI calculator",
    placeholder_amount: 500000,
  },
  {
    title: "Children's education",
    calculatorHref: "/in/calculators/sip",
    calculatorLabel: "Try the SIP calculator",
    placeholder_amount: 2000000,
  },
  {
    title: "Emergency fund",
    calculatorHref: "/in/calculators/fd",
    calculatorLabel: "Try the FD calculator",
    placeholder_amount: 300000,
  },
  {
    title: "Buy a car",
    calculatorHref: "/calculators/car-loan",
    calculatorLabel: "Try the car loan calculator",
    placeholder_amount: 800000,
  },
] as const;

const DATE_LOCALE_FALLBACK = "en-GB";

function daysUntil(dateString: string): number {
  const timestamp = new Date(dateString).getTime();
  if (Number.isNaN(timestamp)) return 0;
  const remaining = Math.ceil((timestamp - Date.now()) / (1000 * 60 * 60 * 24));
  return Math.max(0, remaining);
}

function formatTargetDate(dateString: string, locale: string): string | null {
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString(locale || DATE_LOCALE_FALLBACK, { day: "2-digit", month: "short", year: "numeric" });
}

export default function GoalTracker() {
  const { currency, locale } = useCurrency();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [user, setUser] = useState<User | null>(auth?.currentUser ?? null);
  const [newGoal, setNewGoal] = useState<Partial<GoalPayload>>({
    title: "",
    target_amount: undefined,
    current_amount: 0,
    target_date: "",
  });
  const [editingGoalId, setEditingGoalId] = useState<string | null>(null);
  const [editingAmount, setEditingAmount] = useState<number>(0);

  const loadGoals = async (activeUser: User) => {
    setLoading(true);
    try {
      const token = await activeUser.getIdToken();
      const dashboard = await getUserDashboard(token);
      const result = dashboard.result as { goals?: Goal[] };
      setGoals(result.goals ?? []);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to load goals");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        loadGoals(nextUser);
      } else {
        setGoals([]);
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  const handleCreateGoal = async () => {
    if (!user) return;
    if (!newGoal.title || !newGoal.target_amount) {
      toast.error("Please enter a title and target amount.");
      return;
    }

    setAdding(true);
    try {
      const token = await user.getIdToken();
      await createGoal(token, {
        title: newGoal.title,
        target_amount: Number(newGoal.target_amount),
        current_amount: Number(newGoal.current_amount ?? 0),
        target_date: newGoal.target_date || null,
      });
      setNewGoal({ title: "", target_amount: undefined, current_amount: 0, target_date: "" });
      await loadGoals(user);
      toast.success("Goal created.");
      trackEvent("goal_created");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to create goal");
    } finally {
      setAdding(false);
    }
  };

  const handleDelete = async (goalId: string) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      await deleteGoal(token, goalId);
      setGoals((prev) => prev.filter((goal) => goal.id !== goalId));
      toast.success("Goal deleted.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to delete goal");
    }
  };

  const startInlineUpdate = (goal: Goal) => {
    setEditingGoalId(goal.id);
    setEditingAmount(goal.current_amount);
  };

  const handleUpdateProgress = async (goalId: string) => {
    if (!user) return;
    try {
      const token = await user.getIdToken();
      await updateGoal(token, goalId, { current_amount: editingAmount });
      setGoals((prev) => prev.map((goal) => (goal.id === goalId ? { ...goal, current_amount: editingAmount } : goal)));
      setEditingGoalId(null);
      toast.success("Goal updated.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Unable to update goal");
    }
  };

  if (!user) return null;

  return (
    <section className="space-y-6" aria-labelledby="goals-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="eyebrow">Goals</p>
          <h2 id="goals-heading" className="display-tight mt-2 text-2xl">
            What you&apos;re working toward
          </h2>
        </div>
        <span className="chip">
          <span className="metric font-medium">{goals.length}</span> active
        </span>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2" role="status" aria-label="Loading goals">
          <div className="skeleton h-36" />
          <div className="skeleton h-36" />
        </div>
      ) : null}

      {!loading && goals.length === 0 ? (
        <div className="rounded-xl border border-dashed border-line-strong bg-surface-subtle/60 p-6 text-sm text-content-secondary">
          No goals yet. Start from a template below or add your own.
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {goals.map((goal) => {
          const percentage = Math.min(100, goal.target_amount > 0 ? (goal.current_amount / goal.target_amount) * 100 : 0);
          const progressColor =
            percentage >= 100 ? "bg-success" : percentage >= 50 ? "bg-accent" : "bg-highlight";
          const targetDateLabel =
                      typeof goal.target_date === "string" && goal.target_date.trim() ? formatTargetDate(goal.target_date, locale) : null;

          if (editingGoalId === goal.id) {
            return (
              <div key={goal.id} className="card p-5">
                <label htmlFor={`edit-${goal.id}`} className="text-sm font-semibold text-content-primary">
                  Update progress · {goal.title}
                </label>
                <div className="mt-3 flex flex-wrap gap-2">
                  <input
                    id={`edit-${goal.id}`}
                    type="number"
                    value={editingAmount}
                    onChange={(event) => setEditingAmount(Number(event.target.value))}
                    className="field field-mono min-w-0 flex-1"
                  />
                  <button type="button" onClick={() => handleUpdateProgress(goal.id)} className="btn btn-primary btn-sm">
                    Save
                  </button>
                  <button type="button" onClick={() => setEditingGoalId(null)} className="btn btn-secondary btn-sm">
                    Cancel
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={goal.id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-content-primary">{goal.title}</p>
                  <p className="metric mt-1 text-sm text-content-secondary">
                        {formatMoney(goal.current_amount, currency, { locale, maximumFractionDigits: 0 })}
                    <span className="text-content-muted"> of </span>
                        {formatMoney(goal.target_amount, currency, { locale, maximumFractionDigits: 0 })}
                  </p>
                  {targetDateLabel ? (
                    <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                      Target {targetDateLabel}
                    </p>
                  ) : null}
                </div>
                <div className="flex shrink-0 gap-1">
                  <button type="button" onClick={() => startInlineUpdate(goal)} className="btn btn-ghost btn-sm">
                    Update
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(goal.id)}
                    className="btn btn-ghost btn-sm text-danger hover:text-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-surface-inset" aria-hidden="true">
                <div
                  style={{ width: `${percentage}%` }}
                  className={`h-full rounded-full transition-all duration-300 ${progressColor}`}
                />
              </div>
              <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                <span>{percentage.toFixed(0)}% complete</span>
                {typeof goal.target_date === "string" && goal.target_date.trim() ? (
                  <span>{daysUntil(goal.target_date)} days left</span>
                ) : null}
              </div>
            </div>
          );
        })}
      </div>

      <div className="card p-5">
        <h3 className="text-sm font-semibold tracking-tight">Start from a template</h3>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {GOAL_TEMPLATES.map((template) => (
            <div key={template.title} className="rounded-lg border border-line bg-surface-subtle/60 px-3.5 py-3">
              <button
                type="button"
                onClick={() =>
                  setNewGoal((prev) => ({
                    ...prev,
                    title: template.title,
                    target_amount: template.placeholder_amount,
                    current_amount: prev.current_amount ?? 0,
                  }))
                }
                className="w-full text-left text-sm font-medium text-content-primary transition-colors hover:text-accent-ink"
              >
                {template.title}
              </button>
              <Link href={template.calculatorHref} className="mt-1 block text-xs text-content-muted hover:text-accent-ink">
                {template.calculatorLabel} →
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 border-t border-line pt-5 md:grid-cols-2">
          <div className="text-sm">
            <label htmlFor="goal-title" className="mb-1.5 block font-medium text-content-primary">
              Goal title
            </label>
            <input
              id="goal-title"
              type="text"
              placeholder="e.g. Emergency fund"
              value={newGoal.title ?? ""}
              onChange={(event) => setNewGoal((prev) => ({ ...prev, title: event.target.value }))}
              className="field"
            />
          </div>
          <div className="text-sm">
            <label htmlFor="goal-target" className="mb-1.5 block font-medium text-content-primary">
              Target amount
            </label>
            <input
              id="goal-target"
              type="number"
              placeholder="500000"
              value={newGoal.target_amount ?? ""}
              onChange={(event) => setNewGoal((prev) => ({ ...prev, target_amount: Number(event.target.value) }))}
              className="field field-mono"
            />
          </div>
          <div className="text-sm">
            <label htmlFor="goal-current" className="mb-1.5 block font-medium text-content-primary">
              Current amount
            </label>
            <input
              id="goal-current"
              type="number"
              placeholder="0"
              value={newGoal.current_amount ?? ""}
              onChange={(event) => setNewGoal((prev) => ({ ...prev, current_amount: Number(event.target.value) }))}
              className="field field-mono"
            />
          </div>
          <div className="text-sm">
            <label htmlFor="goal-date" className="mb-1.5 block font-medium text-content-primary">
              Target date <span className="font-normal text-content-muted">(optional)</span>
            </label>
            <input
              id="goal-date"
              type="date"
              value={newGoal.target_date ?? ""}
              onChange={(event) => setNewGoal((prev) => ({ ...prev, target_date: event.target.value }))}
              className="field"
            />
          </div>
          <button
            type="button"
            onClick={handleCreateGoal}
            disabled={adding}
            className="btn btn-primary md:col-span-2"
          >
            {adding ? "Saving…" : "Add goal"}
          </button>
        </div>
      </div>
    </section>
  );
}
