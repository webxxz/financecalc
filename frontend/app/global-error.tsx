"use client";

export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body className="bg-page px-5 py-16 text-content-primary antialiased">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Application error</h2>
          <p className="mt-2 text-sm text-content-secondary">Please retry in a moment.</p>
          <button
            type="button"
            onClick={() => reset()}
            className="mt-6 rounded-lg bg-night px-5 py-2.5 text-sm font-medium text-on-night"
          >
            Retry
          </button>
        </div>
      </body>
    </html>
  );
}
