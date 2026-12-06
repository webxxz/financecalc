"use client";

import { FormEvent, useState } from "react";
import { toast } from "sonner";

import { sendContactMessage } from "@/lib/api";

type Status = { tone: "success" | "error"; message: string } | null;

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<Status>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await sendContactMessage({ name, email, message });
      setStatus({ tone: "success", message: "Message sent. We usually reply within two business days." });
      toast.success("Message sent successfully.");
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      const failureMessage = err instanceof Error ? err.message : "Unable to send message.";
      setStatus({ tone: "error", message: failureMessage });
      toast.error(failureMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-4 p-6 md:p-8">
      <div>
        <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-content-primary">
          Name
        </label>
        <input
          id="contact-name"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-content-primary">
          Email
        </label>
        <input
          id="contact-email"
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          className="field"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-content-primary">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          minLength={10}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="How can we help?"
          className="field min-h-32 resize-y"
        />
      </div>

      <button type="submit" disabled={loading} className="btn btn-primary">
        {loading ? "Sending…" : "Send message"}
      </button>

      <div aria-live="polite">
        {status ? (
          <p
            role={status.tone === "error" ? "alert" : "status"}
            className={`rounded-lg border px-4 py-3 text-sm ${
              status.tone === "success"
                ? "border-success/30 bg-success-soft text-success"
                : "border-danger/30 bg-danger-soft text-danger"
            }`}
          >
            {status.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}
