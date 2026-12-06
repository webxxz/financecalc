export default function CalculatorsLoading() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading calculators">
      <div className="space-y-3">
        <div className="skeleton h-3 w-28" />
        <div className="skeleton h-10 w-64" />
        <div className="skeleton h-4 w-full max-w-xl" />
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="card space-y-3 p-5">
            <div className="skeleton h-4 w-2/3" />
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-4/5" />
          </div>
        ))}
      </div>
    </div>
  );
}
