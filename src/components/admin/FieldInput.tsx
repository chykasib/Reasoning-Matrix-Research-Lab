"use client";

import { useState } from "react";
import type { Field } from "@/lib/resources";

export type Values = Record<string, unknown>;

const input = "mt-2 w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm placeholder:text-muted";
const today = () => new Date().toISOString().slice(0, 10);

export function emptyValue(f: Field): unknown {
  switch (f.type) {
    case "boolean": return f.default ?? true;
    case "select": return f.options?.[0] ?? "";
    case "tags":
    case "list": return [];
    case "date": return today();
    case "number": return f.default !== undefined ? String(f.default) : "";
    default: return "";
  }
}

export const emptyItem = (fields: Field[]): Values => Object.fromEntries(fields.map((f) => [f.name, emptyValue(f)]));

// Server data -> form state (numbers become strings for the inputs).
export function toFormValues(fields: Field[], item?: Values | null): Values {
  return Object.fromEntries(
    fields.map((f) => {
      const v = item?.[f.name];
      if (v === undefined || v === null) return [f.name, emptyValue(f)];
      if (f.type === "number") return [f.name, String(v)];
      if (f.type === "list") return [f.name, (v as Values[]).map((row) => toFormValues(f.fields ?? [], row))];
      return [f.name, v];
    })
  );
}

// Form state -> JSON for the API.
export function toPayload(fields: Field[], values: Values): Values {
  return Object.fromEntries(
    fields.map((f) => {
      const v = values[f.name];
      if (f.type === "number") return [f.name, v === "" || v === undefined ? undefined : Number(v)];
      if (f.type === "list") return [f.name, ((v as Values[]) ?? []).map((row) => toPayload(f.fields ?? [], row))];
      return [f.name, v];
    })
  );
}

function TagsField({ id, value, onChange, placeholder }: { id: string; value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [text, setText] = useState(value.join(", "));
  return (
    <input
      id={id}
      className={input}
      value={text}
      placeholder={placeholder ?? "one, two, three"}
      onChange={(e) => {
        setText(e.target.value);
        onChange(e.target.value.split(",").map((t) => t.trim()).filter(Boolean));
      }}
    />
  );
}

type Props = { field: Field; value: unknown; onChange: (v: unknown) => void; errors: Record<string, string>; path: string };

export default function FieldInput({ field, value, onChange, errors, path }: Props) {
  const id = `f-${path}`;
  const error = errors[path] ?? Object.entries(errors).find(([k]) => k.startsWith(path + "."))?.[1];
  const label = (
    <label htmlFor={id} className="text-sm font-medium">
      {field.label}
      {field.required && <span aria-hidden="true"> *</span>}
    </label>
  );
  const describedBy = `${id}-help ${id}-err`;
  const help = field.help && <p id={`${id}-help`} className="mt-1 text-xs text-muted">{field.help}</p>;
  const err = error && <p id={`${id}-err`} role="alert" className="mt-1 text-xs text-red-600 dark:text-red-400">{error}</p>;

  let control: React.ReactNode;
  switch (field.type) {
    case "textarea":
      control = <textarea id={id} aria-describedby={describedBy} rows={field.rows ?? 4} className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />;
      break;
    case "number":
      control = <input id={id} aria-describedby={describedBy} type="number" className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "date":
      control = <input id={id} aria-describedby={describedBy} type="date" className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} />;
      break;
    case "boolean":
      return (
        <div>
          <label className="inline-flex items-center gap-3 text-sm font-medium">
            <input id={id} type="checkbox" className="h-4 w-4" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
            {field.label}
          </label>
          {help}
        </div>
      );
    case "select":
      control = (
        <select id={id} aria-describedby={describedBy} className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => (<option key={o} value={o}>{o}</option>))}
        </select>
      );
      break;
    case "tags":
      control = <TagsField id={id} value={(value as string[]) ?? []} onChange={onChange} placeholder={field.placeholder} />;
      break;
    case "list": {
      const items = (value as Values[]) ?? [];
      const sub = field.fields ?? [];
      const full = items.length >= (field.maxItems ?? 20);
      return (
        <fieldset className="rounded-xl border border-line p-4">
          <legend className="px-2 text-sm font-medium">{field.label}</legend>
          {help}
          <div className="space-y-4">
            {items.map((row, i) => (
              <div key={i} className="rounded-lg border border-line bg-bg/50 p-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  {sub.map((sf) => (
                    <div key={sf.name} className={sf.type === "textarea" ? "sm:col-span-2" : ""}>
                      <FieldInput
                        field={sf}
                        value={row[sf.name]}
                        errors={errors}
                        path={`${path}.${i}.${sf.name}`}
                        onChange={(v) => onChange(items.map((r, j) => (j === i ? { ...r, [sf.name]: v } : r)))}
                      />
                    </div>
                  ))}
                </div>
                <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="mt-3 text-xs text-red-600 hover:underline dark:text-red-400">
                  Remove this {field.itemLabel ?? "item"}
                </button>
              </div>
            ))}
          </div>
          <button type="button" disabled={full} onClick={() => onChange([...items, emptyItem(sub)])} className="mt-4 rounded-full border border-line px-4 py-1.5 text-xs font-medium hover:border-accent disabled:opacity-50">
            Add {field.itemLabel ?? "item"}
          </button>
          {err}
        </fieldset>
      );
    }
    default:
      control = <input id={id} aria-describedby={describedBy} type="text" className={input} value={String(value ?? "")} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />;
  }

  return (
    <div>
      {label}
      {control}
      {help}
      {err}
    </div>
  );
}
