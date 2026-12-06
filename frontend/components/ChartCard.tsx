"use client";

type ChartCardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export default function ChartCard({ title, children, className = "" }: ChartCardProps) {
  return (
    <div className={`rounded-xl border border-line bg-surface p-4 ${className}`}>
      <h3 className="mb-4 text-sm font-semibold tracking-tight text-content-primary">{title}</h3>
      {children}
    </div>
  );
}
