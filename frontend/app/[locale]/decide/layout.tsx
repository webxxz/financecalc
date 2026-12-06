import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Decision Lab",
  description:
    "Describe a financial decision in plain language. FinanceCalc compares the paths, runs the numbers, and explains the trade-off.",
  alternates: { canonical: "/decide" },
};

export default function DecideLayout({ children }: { children: React.ReactNode }) {
  return children;
}
