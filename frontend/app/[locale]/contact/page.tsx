import type { Metadata } from "next";

import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact",
  description: "Send support and partnership requests to FinanceCalc.app.",
};

const NOTES = [
  { label: "Support", body: "Questions about a result, an account, or a bug you hit." },
  { label: "Partnerships", body: "Co-marketing, integrations, and content collaborations." },
  { label: "Press", body: "Data requests, interviews, and media assets." },
];

export default function ContactPage() {
  return (
    <div className="space-y-10">
      <header className="max-w-2xl">
        <p className="eyebrow">Contact</p>
        <h1 className="display mt-4 text-[clamp(2.25rem,4.5vw,3.25rem)]">Talk to us</h1>
        <p className="mt-3 text-[1.0625rem] leading-relaxed text-content-secondary">
          Send a note and a real person will read it. For help with a specific number, include the calculator and the
          inputs you used.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <aside className="space-y-4">
          {NOTES.map((note) => (
            <div key={note.label} className="card-subtle p-5">
              <p className="eyebrow">{note.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-content-secondary">{note.body}</p>
            </div>
          ))}
          <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-content-muted">
            We usually reply within two business days. No financial advice is given over email.
          </p>
        </aside>
      </div>
    </div>
  );
}
