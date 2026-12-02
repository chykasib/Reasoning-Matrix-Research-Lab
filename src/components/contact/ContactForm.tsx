"use client";

import { useState } from "react";
import { Send } from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";
const MAX_WORDS = 256;
const input = "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm placeholder:text-muted";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "", website: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");

  const words = form.message.trim() ? form.message.trim().split(/\s+/).length : 0;
  const tooLong = words > MAX_WORDS;
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (tooLong) { setStatus("error"); setFeedback(`Message is limited to ${MAX_WORDS} words.`); return; }
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Couldn't send your message. Try again.");
      setStatus("success");
      setFeedback("Message sent. We'll reply by email.");
      setForm({ name: "", email: "", subject: "", message: "", website: "" });
    } catch (err) {
      setStatus("error");
      setFeedback(err instanceof Error ? err.message : "Couldn't send your message. Try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="text-sm font-medium">Name <span aria-hidden="true">*</span></label>
          <input id="c-name" required maxLength={100} autoComplete="name" value={form.name} onChange={set("name")} placeholder="Your name" className={input} />
        </div>
        <div>
          <label htmlFor="c-email" className="text-sm font-medium">Email <span aria-hidden="true">*</span></label>
          <input id="c-email" type="email" required autoComplete="email" value={form.email} onChange={set("email")} placeholder="your.email@example.com" className={input} />
        </div>
      </div>
      <div>
        <label htmlFor="c-subject" className="text-sm font-medium">Subject <span aria-hidden="true">*</span></label>
        <input id="c-subject" required maxLength={150} value={form.subject} onChange={set("subject")} placeholder="What is this regarding?" className={input} />
      </div>
      <div>
        <label htmlFor="c-message" className="text-sm font-medium">Message <span aria-hidden="true">*</span></label>
        <textarea id="c-message" required rows={7} value={form.message} onChange={set("message")} placeholder="Tell us more about your inquiry..." aria-describedby="c-count" className={input} />
        <p id="c-count" className={`mt-2 text-xs ${tooLong ? "text-red-600 dark:text-red-400" : "text-muted"}`}>{words}/{MAX_WORDS} words</p>
      </div>

      {/* Honeypot: hidden from people, visible to simple bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="c-website">Website</label>
        <input id="c-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} />
      </div>

      <button type="submit" disabled={status === "loading"} className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-btn px-6 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgb(var(--c-accent)/0.35)] disabled:opacity-60">
        <Send className="h-4 w-4" aria-hidden="true" />
        {status === "loading" ? "Sending…" : "Send Message"}
      </button>
      <p role="status" className={`min-h-5 text-sm ${status === "error" ? "text-red-600 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
        {status === "success" || status === "error" ? feedback : ""}
      </p>
    </form>
  );
}
