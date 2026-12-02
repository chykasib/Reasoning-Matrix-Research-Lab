"use client";

import { useState } from "react";
import type { ResourceDef } from "@/lib/resources";
import FieldInput, { toFormValues, toPayload, type Values } from "./FieldInput";

type Props = {
  resource: ResourceDef;
  initial: Values | null; // null = new item
  onSaved: (item: Values) => void;
  onCancel?: () => void;
};

export default function ResourceForm({ resource, initial, onSaved, onCancel }: Props) {
  const [values, setValues] = useState<Values>(() => toFormValues(resource.fields, initial));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  const id = initial?.id as string | undefined;
  const url = resource.singleton || !id ? `/api/admin/${resource.key}` : `/api/admin/${resource.key}/${id}`;
  const method = resource.singleton || id ? "PUT" : "POST";

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage("");
    setErrors({});
    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toPayload(resource.fields, values)),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrors(data.fieldErrors ?? {});
        setMessage(data.error ?? "Could not save.");
        return;
      }
      onSaved(data.item);
    } catch {
      setMessage("Could not reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {resource.fields.map((f) => (
        <FieldInput key={f.name} field={f} path={f.name} value={values[f.name]} errors={errors} onChange={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
      ))}
      <div className="flex flex-wrap items-center gap-3 pt-2">
        <button type="submit" disabled={busy} className="rounded-full bg-btn px-6 py-2.5 text-sm font-medium text-white disabled:opacity-60">
          {busy ? "Saving…" : resource.singleton ? "Save changes" : id ? "Save changes" : `Add ${resource.singular}`}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} className="rounded-full border border-line px-6 py-2.5 text-sm font-medium hover:border-accent">Cancel</button>
        )}
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">{message}</p>
      </div>
    </form>
  );
}
