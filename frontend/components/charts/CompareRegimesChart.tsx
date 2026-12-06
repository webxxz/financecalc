"use client";

import { Bar, BarChart, Cell, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { formatCurrency } from "@/lib/currency";

type CompareRegimesChartProps = {
  oldRegimeTax: number;
  newRegimeTax: number;
  currency: string;
};

const OLD_COLOR = "#c48a2f";
const NEW_COLOR = "#2f6b52";
const TICK_COLOR = "#8b8b80";

const TOOLTIP_STYLE = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  borderRadius: 10,
  color: "var(--ink)",
  fontSize: 12,
  boxShadow: "0 10px 30px rgba(0, 0, 0, 0.12)",
};

type TickProps = {
  x?: number;
  y?: number;
  payload?: { value: string };
  betterRegimeName: string;
};

function CustomTick({ x = 0, y = 0, payload, betterRegimeName }: TickProps) {
  const isBetter = payload?.value === betterRegimeName;
  return (
    <g transform={`translate(${x},${y})`}>
      <text x={0} y={0} dy={16} textAnchor="middle" fill={TICK_COLOR} fontSize={12}>
        {payload?.value}
      </text>
      {isBetter ? (
        <text x={0} y={0} dy={32} textAnchor="middle" fill="#2f6b52" fontSize={11}>
          ✓ Better
        </text>
      ) : null}
    </g>
  );
}

export default function CompareRegimesChart({ oldRegimeTax, newRegimeTax, currency }: CompareRegimesChartProps) {
  const data = [
    { name: "Old regime", value: oldRegimeTax, fill: OLD_COLOR },
    { name: "New regime", value: newRegimeTax, fill: NEW_COLOR },
  ];
  const betterRegimeName = oldRegimeTax <= newRegimeTax ? "Old regime" : "New regime";
  const money = (value: number) => formatCurrency(value, currency, { maximumFractionDigits: 0 });

  return (
    <ResponsiveContainer width="100%" height={210}>
      <BarChart data={data} margin={{ top: 24, right: 16, left: 8, bottom: 26 }}>
        <XAxis
          dataKey="name"
          tick={(props) => <CustomTick {...props} betterRegimeName={betterRegimeName} />}
          interval={0}
          axisLine={{ stroke: "rgba(120,128,120,0.22)" }}
          tickLine={false}
        />
        <YAxis tick={{ fill: TICK_COLOR, fontSize: 11 }} tickLine={false} axisLine={false} tickFormatter={(value: number) => money(value)} width={72} />
        <Tooltip
          formatter={(value) => money(Number(value))}
          contentStyle={TOOLTIP_STYLE}
          itemStyle={{ color: "var(--ink)" }}
          cursor={{ fill: "rgba(120,128,120,0.08)" }}
        />
        <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={false} maxBarSize={72}>
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.fill} />
          ))}
          <LabelList
            dataKey="value"
            position="top"
            formatter={(value: number) => money(value)}
            style={{ fill: "var(--ink-2)", fontSize: 11 }}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
