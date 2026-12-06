"use client";

import { Link } from "@/i18n/navigation";
import { useState } from "react";

import type { CalculatorResponse } from "@/lib/api";
import { trackEvent } from "@/lib/analytics";
import { generateCalculatorPDF } from "@/lib/pdf-generator";
import { useUsage } from "@/lib/usage-context";

type Props = {
  title: string;
  inputs: Record<string, unknown>;
  result: CalculatorResponse;
  currency: string;
};

export default function ExportPDFButton({ title, inputs, result, currency }: Props) {
  const { isProUser } = useUsage();
  const [loading, setLoading] = useState(false);
  const [showUpgrade, setShowUpgrade] = useState(false);

  const handleExport = async () => {
    if (!isProUser) {
      setShowUpgrade(true);
      return;
    }

    setLoading(true);
    try {
      await generateCalculatorPDF(title, inputs, result, currency);
      trackEvent("pdf_exported", {
        calculator_type: title,
        currency,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={handleExport}
        disabled={loading}
        className="btn btn-secondary btn-sm"
        aria-describedby={showUpgrade ? "pdf-upgrade-note" : undefined}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5">
          <path
            d="M8 2v8m0 0 3-3m-3 3L5 7M3 12v1a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {loading ? "Generating…" : "Export PDF"}
        {!isProUser ? <span className="chip chip-highlight px-1.5 py-0 text-[10px]">Pro</span> : null}
      </button>

      {showUpgrade ? (
        <div
          id="pdf-upgrade-note"
          role="status"
          className="absolute right-0 top-full z-10 mt-2 w-64 rounded-lg border border-line bg-surface p-3 text-xs leading-relaxed text-content-secondary shadow-lg"
        >
          PDF export is part of Pro.{" "}
          <Link href="/pro" className="link font-medium">
            Join the waitlist
          </Link>
          .
        </div>
      ) : null}
    </div>
  );
}
