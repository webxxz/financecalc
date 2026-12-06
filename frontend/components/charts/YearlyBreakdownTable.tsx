"use client";

import { formatCurrency } from "@/lib/currency";

type YearlyBreakdownTableProps = {
  rows: Array<{ year: number; principal_paid: number; interest_paid: number; balance: number }>;
  currency: string;
};

export default function YearlyBreakdownTable({ rows, currency }: YearlyBreakdownTableProps) {
  const money = (value: number) => formatCurrency(value, currency, { maximumFractionDigits: 0 });

  return (
    <div className="max-h-72 overflow-y-auto rounded-lg border border-line">
      <table className="w-full border-collapse text-sm">
        <thead className="sticky top-0 z-10 bg-surface-subtle">
          <tr>
            <th className="border-b border-line px-3 py-2.5 text-left font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
              Year
            </th>
            <th className="border-b border-line px-3 py-2.5 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
              Principal
            </th>
            <th className="border-b border-line px-3 py-2.5 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
              Interest
            </th>
            <th className="border-b border-line px-3 py-2.5 text-right font-mono text-[10px] uppercase tracking-[0.1em] text-content-muted">
              Balance
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.year} className="transition-colors hover:bg-surface-subtle">
              <td className="border-b border-line px-3 py-2 metric text-content-secondary">{row.year}</td>
              <td className="border-b border-line px-3 py-2 text-right metric text-content-secondary">
                {money(row.principal_paid)}
              </td>
              <td className="border-b border-line px-3 py-2 text-right metric text-content-secondary">
                {money(row.interest_paid)}
              </td>
              <td className="border-b border-line px-3 py-2 text-right metric font-medium text-content-primary">
                {money(row.balance)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
