"use client";

import { useCallback, useEffect, useState } from "react";
import { Plus } from "lucide-react";
import type { ResourceDef } from "@/lib/resources";
import ResourceForm from "./ResourceForm";
import type { Values } from "./FieldInput";

type Item = Values & { id: string };

function Cell({ resource, col, item }: { resource: ResourceDef; col: string; item: Item }) {
  const v = item[col];
  if (col === "createdAt") return <>{v ? new Date(String(v)).toLocaleString() : ""}</>;
  const field = resource.fields.find((f) => f.name === col);
  if (!field) return <>{String(v ?? "")}</>;
  if (field.type === "boolean") return <>{v ? "Yes" : "No"}</>;
  if (field.type === "tags") return <>{((v as string[]) ?? []).join(", ")}</>;
  if (field.type === "textarea") {
    const text = String(v ?? "");
    if (resource.readOnly) {
      return (
        <details>
          <summary className="cursor-pointer text-accent">Read</summary>
          <p className="mt-2 max-w-md whitespace-pre-wrap text-sm">{text}</p>
        </details>
      );
    }
    return <>{text.length > 70 ? text.slice(0, 70) + "…" : text}</>;
  }
  const text = String(v ?? "");
  return <>{text.length > 70 ? text.slice(0, 70) + "…" : text}</>;
}

export default function ResourceManager({ resource }: { resource: ResourceDef }) {
  const [items, setItems] = useState<Item[] | null>(null);
  const [editing, setEditing] = useState<Item | "new" | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setError("");
    try {
      const res = await fetch(`/api/admin/${resource.key}`);
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error ?? "Could not load.");
      setItems(data.items);
    } catch (e) {
      setItems([]);
      setError(e instanceof Error ? e.message : "Could not load.");
    }
  }, [resource.key]);

  useEffect(() => { load(); }, [load]);

  async function remove(item: Item) {
    if (!window.confirm(`Delete this ${resource.singular}? This cannot be undone.`)) return;
    const res = await fetch(`/api/admin/${resource.key}/${item.id}`, { method: "DELETE" });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      setError(data.error ?? "Could not delete.");
      return;
    }
    setNotice(`Deleted.`);
    load();
  }

  if (editing) {
    return (
      <div>
        <h2 className="text-xl font-bold">{editing === "new" ? `Add ${resource.singular}` : `Edit ${resource.singular}`}</h2>
        <div className="mt-6 max-w-3xl">
          <ResourceForm
            resource={resource}
            initial={editing === "new" ? null : editing}
            onCancel={() => setEditing(null)}
            onSaved={() => { setNotice("Saved. The public site is updated."); setEditing(null); load(); }}
          />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">{items ? `${items.length} ${items.length === 1 ? resource.singular : resource.label.toLowerCase()}` : "Loading…"}</p>
        {!resource.readOnly && (
          <button type="button" onClick={() => { setNotice(""); setEditing("new"); }} className="inline-flex items-center gap-2 rounded-full bg-btn px-5 py-2 text-sm font-medium text-white">
            <Plus className="h-4 w-4" aria-hidden="true" /> Add {resource.singular}
          </button>
        )}
      </div>

      <p role="status" className="mt-4 min-h-5 text-sm text-emerald-700 dark:text-emerald-400">{notice}</p>
      {error && <p role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>}

      {items && items.length === 0 && !error && (
        <p className="mt-6 rounded-xl border border-line bg-card p-8 text-center text-muted">
          Nothing here yet.{!resource.readOnly && " Use the button above to add the first one."}
        </p>
      )}

      {items && items.length > 0 && (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-line bg-card text-xs uppercase tracking-wide text-muted">
              <tr>
                {resource.columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 font-semibold">
                    {c === "createdAt" ? "Received" : resource.fields.find((f) => f.name === c)?.label ?? c}
                  </th>
                ))}
                <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {items.map((item) => (
                <tr key={item.id} className="align-top">
                  {resource.columns.map((c) => (
                    <td key={c} className="px-4 py-3"><Cell resource={resource} col={c} item={item} /></td>
                  ))}
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    {!resource.readOnly && (
                      <button type="button" onClick={() => { setNotice(""); setEditing(item); }} className="mr-4 text-accent hover:underline">Edit</button>
                    )}
                    <button type="button" onClick={() => remove(item)} className="text-red-600 hover:underline dark:text-red-400">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
