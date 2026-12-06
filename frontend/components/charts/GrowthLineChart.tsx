"use client";

import { CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { formatCurrency, formatNumber } from "@/lib/currency";

type GrowthLineChartProps = {
  data: Array<{ year: number; invested: number; value: number }>;
  currency: string;
};

const VALUE_COLOR = "#2f6b52";
const INVESTED_COLOR = "#9aa39c";
const GRID_COLOR = "rgba(120, 128, 120, 0.22)";
const TICK_COLOR = "#8b8b80";

const TOOLTIP_STYLE = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  borderRadius: 10,
  color: "var(--ink)",
  fontSize: 12,
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
};

function formatYAxisTick(value: number, currency: string): string {
  try {
    return formatCurrency(value, currency, { compact: true, maximumFractionDigits: 1 });
  } catch {
    return formatNumber(value, { maximumFractionDigits: 1 });
  }
}

export default function GrowthLineChart({ data, currency }: GrowthLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" stroke={GRID_COLOR} vertical={false} />
        <XAxis
          dataKey="year"
          tick={{ fill: TICK_COLOR, fontSize: 11 }}
          tickLine={false}
          axisLine={{ stroke: GRID_COLOR }}
        />
        <YAxis
          tickFormatter={(value: number) => formatYAxisTick(value, currency)}
          tick={{ fill: TICK_COLOR, fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          width={56}
        />
        <Tooltip
          formatter={(value: number) =>
            formatCurrency(value, currency, { maximumFractionDigits: 0 })
          }
          contentStyle={TOOLTIP_STYLE}
          itemStyle={{ color: "var(--ink)" }}
          labelStyle={{ color: "var(--ink-2)" }}
        />
        <Legend iconType="plainline" wrapperStyle={{ fontSize: 12, color: "var(--ink-2)" }} />
        <Line
          type="monotone"
          dataKey="value"
          name="Total value"
          stroke={VALUE_COLOR}
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 4 }}
          isAnimationActive={false}
        />
        <Line
          type="monotone"
          dataKey="invested"
          name="Invested"
          stroke={INVESTED_COLOR}
          strokeWidth={1.5}
          strokeDasharray="4 4"
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
