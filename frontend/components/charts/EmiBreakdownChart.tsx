"use client";

import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

import { formatCurrency } from "@/lib/currency";

type EmiBreakdownChartProps = {
  principal: number;
  totalInterest: number;
  currency: string;
};

const PRINCIPAL_COLOR = "#2f6b52";
const INTEREST_COLOR = "#c48a2f";

const TOOLTIP_STYLE = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  borderRadius: 10,
  color: "var(--ink)",
  fontSize: 12,
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
};

export default function EmiBreakdownChart({ principal, totalInterest, currency }: EmiBreakdownChartProps) {
  const data = [
    { name: "Principal", value: principal, color: PRINCIPAL_COLOR },
    { name: "Interest", value: totalInterest, color: INTEREST_COLOR },
  ];

  const money = (value: number) => formatCurrency(value, currency, { maximumFractionDigits: 0 });

  return (
    <ResponsiveContainer width="100%" height={230}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          innerRadius={62}
          outerRadius={92}
          paddingAngle={2}
          cornerRadius={4}
          stroke="none"
          isAnimationActive={false}
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
            formatter={(value) => money(Number(value))}
          contentStyle={TOOLTIP_STYLE}
          itemStyle={{ color: "var(--ink)" }}
        />
        <Legend
          layout="horizontal"
          verticalAlign="bottom"
          align="center"
          iconType="circle"
          iconSize={8}
          wrapperStyle={{ fontSize: 12, color: "var(--ink-2)" }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
