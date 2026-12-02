"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LogIn } from "lucide-react";

const input =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-sm";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Could not log in.");
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not reach the server.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="a-email" className="text-sm font-medium">
          Email
        </label>
        <input
          id="a-email"
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={input}
        />
      </div>
      <div>
        <label htmlFor="a-pass" className="text-sm font-medium">
          Password
        </label>
        <input
          id="a-pass"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={input}
        />
      </div>
      <button
        type="submit"
        disabled={busy}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-btn px-6 py-3 text-sm font-medium text-white disabled:opacity-60"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />{" "}
        {busy ? "Logging in…" : "Log in"}
      </button>
      <p
        role="alert"
        className="min-h-5 text-sm text-red-600 dark:text-red-400"
      >
        {error}
      </p>
    </form>
  );
}
