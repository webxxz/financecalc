"use client";

import { useEffect } from "react";
import { toast } from "sonner";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    toast.error("Something went wrong. Please try again.");
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-lg py-16 text-center">
      <p className="eyebrow justify-center">Error</p>
      <h2 className="display-tight mt-4 text-3xl">This page didn&apos;t load</h2>
      <p className="mt-2 text-sm leading-relaxed text-content-secondary">
        Something went wrong on our side. Retrying usually fixes it.
      </p>
      <button type="button" onClick={() => reset()} className="btn btn-primary mt-6">
        Try again
      </button>
    </div>
  );
}
