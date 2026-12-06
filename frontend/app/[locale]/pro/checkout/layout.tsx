import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Join the Pro waitlist",
  description: "Join the FinanceCalc Pro waitlist and get early access when the paid plan opens.",
  alternates: { canonical: "/pro/checkout" },
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
