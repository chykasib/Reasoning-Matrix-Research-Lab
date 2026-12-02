"use client";

import { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Couldn't subscribe. Try again.");
      setStatus("success");
      setMessage("You're subscribed. We'll email you when there's news.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Couldn't subscribe. Try again.");
    }
  }

  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-2xl border border-line bg-gradient-to-br from-sky-500/15 via-card to-indigo-500/10 px-6 py-16 text-center">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Mail className="h-5 w-5" aria-hidden="true" />
        </span>
        <h2 className="mt-6 text-3xl font-bold tracking-tight md:text-4xl">Stay in the Loop</h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">Get the latest research updates, events, and publications delivered to your inbox.</p>

        <form onSubmit={onSubmit} noValidate className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="min-w-0 flex-1 rounded-full border border-line bg-bg/60 px-5 py-3 text-sm placeholder:text-muted"
          />
          <button type="submit" disabled={status === "loading"} className="inline-flex items-center justify-center gap-2 rounded-full bg-btn px-6 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgb(var(--c-accent)/0.35)] disabled:opacity-60">
            {status === "loading" ? "Subscribing…" : <>Subscribe <ArrowRight className="h-4 w-4" aria-hidden="true" /></>}
          </button>
        </form>
        <p role="status" className={`mt-4 min-h-5 text-xs ${status === "error" ? "text-red-600 dark:text-red-400" : "text-muted"}`}>
          {status === "success" || status === "error" ? message : "We respect your privacy. Unsubscribe at any time."}
        </p>
      </div>
    </section>
  );
}
