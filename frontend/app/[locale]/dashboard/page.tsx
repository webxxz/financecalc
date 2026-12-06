import type { Metadata } from "next";

import DashboardClient from "@/components/DashboardClient";
import DashboardGate from "@/components/DashboardGate";
import GoalTracker from "@/components/GoalTracker";

export const metadata: Metadata = {
  alternates: { canonical: "/dashboard" },
  title: "Dashboard",
  description: "Track saved calculations, goals, and history from your FinanceCalc account.",
  robots: { index: false, follow: false },
};

export default function DashboardPage() {
  return (
    <div className="space-y-12">
      <header className="max-w-2xl">
        <p className="eyebrow">Your workspace</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,4.5vw,3.25rem)]">Dashboard</h1>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-content-secondary">
          Goals, saved calculations, and recent activity in one place. Everything is private to your account.
        </p>
      </header>

      <DashboardGate>
        <div className="space-y-12">
          <GoalTracker />
          <DashboardClient />
        </div>
      </DashboardGate>
    </div>
  );
}
