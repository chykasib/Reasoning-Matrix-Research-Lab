import mongoose, { Schema, type Model } from "mongoose";
import { resources, type Field } from "./resources";

function defFor(f: Field): Record<string, unknown> {
  switch (f.type) {
    case "number":
      return f.required ? { type: Number, required: true } : { type: Number, default: typeof f.default === "number" ? f.default : 0 };
    case "boolean":
      return { type: Boolean, default: f.default ?? true };
    case "tags":
      return { type: [String], default: [] };
    case "list":
      return {
        type: [new Schema(Object.fromEntries((f.fields ?? []).map((sf) => [sf.name, defFor(sf)])), { _id: false })],
        default: [],
      };
    default: {
      const d: Record<string, unknown> = { type: String, trim: true };
      if (f.required) d.required = true; else d.default = "";
      if (f.unique) d.unique = true;
      if (f.lowercase) d.lowercase = true;
      if (f.type === "select") d.enum = f.options;
      return d;
    }
  }
}

export function getModel(key: string): Model<Record<string, unknown>> {
  const r = resources[key];
  if (!r) throw new Error(`Unknown resource: ${key}`);
  const name = `Lab_${key}`;
  const existing = mongoose.models[name] as Model<Record<string, unknown>> | undefined;
  if (existing) return existing;
  const schema = new Schema(Object.fromEntries(r.fields.map((f) => [f.name, defFor(f)])), { timestamps: true });
  return mongoose.model<Record<string, unknown>>(name, schema, key);
}
