import type { Metadata } from "next";

import NetWorthClient from "./NetWorthClient";

export const metadata: Metadata = {
  alternates: { canonical: "/calculators/net-worth" },
  title: "Net Worth Calculator",
  description: "Calculate your total net worth, debt-to-asset ratio and financial health score.",
};

export default function NetWorthPage() {
  return <NetWorthClient />;
}
