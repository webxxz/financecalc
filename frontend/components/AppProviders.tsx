"use client";

import { Toaster } from "sonner";

import AppErrorBoundary from "@/components/AppErrorBoundary";
import RecentTracker from "@/components/RecentTracker";
import { CurrencyProvider } from "@/lib/currency-context";
import { UsageProvider } from "@/lib/usage-context";

export default function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <UsageProvider>
      <AppErrorBoundary>
        <CurrencyProvider>
          <RecentTracker />
          {children}
          <Toaster
            position="top-right"
            closeButton
            theme="system"
            toastOptions={{
              style: {
                background: "var(--surface)",
                color: "var(--ink)",
                border: "1px solid var(--line)",
              },
            }}
          />
        </CurrencyProvider>
      </AppErrorBoundary>
    </UsageProvider>
  );
}
