"use client";

import { useEffect, useState } from "react";
import type { ResourceDef } from "@/lib/resources";
import ResourceForm from "./ResourceForm";
import type { Values } from "./FieldInput";

export default function SingletonEditor({ resource }: { resource: ResourceDef }) {
  const [item, setItem] = useState<Values | null>(null);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState("");

  useEffect(() => {
    fetch(`/api/admin/${resource.key}`)
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.error ?? "Could not load.");
        setItem(data.item);
      })
      .catch((e) => setError(e instanceof Error ? e.message : "Could not load."));
  }, [resource.key]);

  if (error) return <p role="alert" className="text-sm text-red-600 dark:text-red-400">{error}</p>;
  if (!item) return <p className="text-sm text-muted">Loading…</p>;

  return (
    <div className="max-w-3xl">
      <p role="status" className="mb-4 min-h-5 text-sm text-emerald-700 dark:text-emerald-400">{saved}</p>
      <ResourceForm resource={resource} initial={item} onSaved={(next) => { setItem(next); setSaved("Saved. The public site is updated."); window.scrollTo({ top: 0, behavior: "smooth" }); }} />
    </div>
  );
}
