"use client";

import { onAuthStateChanged, type User } from "firebase/auth";
import { useEffect, useState } from "react";

import EmailPasswordAuth from "@/components/EmailPasswordAuth";
import { auth } from "@/lib/firebase-client";

export default function DashboardGate({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(auth?.currentUser ?? null);
  const [resolved, setResolved] = useState(!auth);

  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setResolved(true);
    });
    return () => unsubscribe();
  }, []);

  if (!resolved) {
    return (
      <div className="grid gap-4 md:grid-cols-2" role="status" aria-label="Checking your session">
        <div className="skeleton h-36" />
        <div className="skeleton h-36" />
      </div>
    );
  }

  if (!user) {
    return (
      <section className="card overflow-hidden">
        <div className="grid md:grid-cols-2">
          <div className="border-b border-line p-8 md:border-b-0 md:border-r md:p-10">
            <p className="eyebrow">Your account</p>
            <h2 className="display-tight mt-3 text-2xl">Sign in to open your workspace</h2>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-content-secondary">
              Goals, saved calculations, and recent activity are private to your account. Sign in or create one to continue.
            </p>
            <ul className="mt-6 space-y-2.5 text-sm text-content-secondary">
              {[
                "Save and track financial goals",
                "Keep a history of every calculation",
                "Export results as PDF",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span aria-hidden className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="p-8 md:p-10">
            <EmailPasswordAuth />
          </div>
        </div>
      </section>
    );
  }

  return <>{children}</>;
}
