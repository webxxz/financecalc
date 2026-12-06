"use client";

import { Link } from "@/i18n/navigation";
import { FormEvent, useState } from "react";

import { sendContactMessage } from "@/lib/api";

export default function CheckoutPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await sendContactMessage({
        name: "Pro Waitlist",
        email,
        message: "Pro waitlist signup from checkout page",
      });
    } catch {
      // silent — do not block
    } finally {
      setSubmitted(true);
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl space-y-10 py-10 text-center md:py-16">
      <div>
        <p className="eyebrow justify-center">Pro · Waitlist</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,5vw,3.5rem)]">
          Pro is <em className="font-normal italic text-accent">launching soon.</em>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[1.0625rem] leading-relaxed text-content-secondary">
          We&apos;re setting up secure payments. Leave your email and we&apos;ll tell you the moment Pro opens — with a
          30% launch discount.
        </p>
      </div>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-2 sm:flex-row">
          <label htmlFor="waitlist-email" className="sr-only">
            Email address
          </label>
          <input
            id="waitlist-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            className="field flex-1"
          />
          <button type="submit" disabled={loading} className="btn btn-primary shrink-0">
            {loading ? "Adding…" : "Notify me"}
          </button>
        </form>
      ) : (
        <div className="mx-auto max-w-md rounded-xl border border-success/30 bg-success-soft px-5 py-4 text-sm text-success">
          You&apos;re on the list. We&apos;ll email you when Pro launches.
        </div>
      )}

      <Link href="/pro" className="link inline-block text-sm">
        ← Back to Pro
      </Link>
    </div>
  );
}
