export default function DashboardLoading() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading dashboard">
      <div className="space-y-3">
        <div className="skeleton h-3 w-24" />
        <div className="skeleton h-9 w-48" />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="skeleton h-36" />
        <div className="skeleton h-36" />
        <div className="skeleton h-48" />
        <div className="skeleton h-48" />
      </div>
    </div>
  );
}
