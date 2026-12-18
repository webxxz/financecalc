"use client";

import { useEffect, useState } from "react";
import { type User, onAuthStateChanged } from "firebase/auth";
import { toast } from "sonner";

import { getUserDashboard } from "@/lib/api";
import { useCurrency } from "@/lib/currency-context";
import { auth } from "@/lib/firebase-client";

type DashboardCalc = {
  id: string;
  calculator_type: string;
  created_at?: string;
};

type DashboardHistory = {
  id: string;
  type: "goal" | "calculation";
  title: string;
  created_at?: string;
};

function formatDate(value: string | undefined, locale: string): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat(locale || "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export default function DashboardClient() {
  const { locale } = useCurrency();
  const [calculations, setCalculations] = useState<DashboardCalc[]>([]);
  const [history, setHistory] = useState<DashboardHistory[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [user, setUser] = useState<User | null>(auth?.currentUser ?? null);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      await Promise.resolve();
      if (cancelled) return;
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const token = await user.getIdToken();
        const data = await getUserDashboard(token);
        if (cancelled) return;
        const result = data.result as {
          calculations?: DashboardCalc[];
          history?: DashboardHistory[];
        };
        setCalculations(result.calculations || []);
        setHistory(result.history || []);
      } catch (err) {
        if (cancelled) return;
        const message = err instanceof Error ? err.message : "Unable to load dashboard";
        setError(message);
        toast.error(message);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    void run();
    return () => {
      cancelled = true;
    };
  }, [user]);

  if (!user) return null;

  return (
    <section className="space-y-6" aria-labelledby="activity-heading">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="eyebrow">Account activity</p>
          <h2 id="activity-heading" className="display-tight mt-2 text-2xl">
            Saved calculations &amp; history
          </h2>
        </div>
        <span className="chip">
          <span className="metric font-medium">{calculations.length}</span> saved
        </span>
      </div>

      {error ? (
        <p role="alert" className="rounded-lg border border-danger/30 bg-danger-soft px-4 py-3 text-sm text-danger">
          {error}
        </p>
      ) : null}

      {loading ? (
        <div className="grid gap-4 lg:grid-cols-2" role="status" aria-label="Loading activity">
          <div className="skeleton h-48" />
          <div className="skeleton h-48" />
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-5">
            <h3 className="text-sm font-semibold tracking-tight">Saved calculations</h3>
            {calculations.length === 0 ? (
              <p className="mt-3 text-sm text-content-secondary">
                Nothing saved yet. Run any calculator while signed in and it lands here.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-line">
                {calculations.map((item) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                    <span className="text-sm font-medium text-content-primary">{item.calculator_type}</span>
                    <span className="metric text-[11px] text-content-muted">{formatDate(item.created_at, locale)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold tracking-tight">History timeline</h3>
            {history.length === 0 ? (
              <p className="mt-3 text-sm text-content-secondary">Your activity timeline will appear here.</p>
            ) : (
              <ol className="mt-3 space-y-3">
                {history.map((item) => (
                  <li key={`${item.type}-${item.id}`} className="flex items-start gap-3 text-sm">
                    <span className="mt-0.5 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    <span className="flex-1">
                      <span className="text-content-primary">{item.title}</span>
                      <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
                        {item.type} · {formatDate(item.created_at, locale)}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
