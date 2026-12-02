import { z, type ZodTypeAny } from "zod";
import type { Field, ResourceDef } from "./resources";

const linkOk = (v: string) => v === "" || /^(https?:\/\/|\/|#|mailto:|tel:)/i.test(v);
const LINK_MSG = "Use a full link (https://...), a /path, or #";

function zodFor(f: Field): ZodTypeAny {
  let s: ZodTypeAny;
  switch (f.type) {
    case "text":
    case "textarea": {
      let b = z.string().trim().max(f.max ?? (f.type === "textarea" ? 20000 : 300));
      if (f.required) b = b.min(1, "Required");
      s = b;
      break;
    }
    case "url": {
      let b = z.string().trim().max(600);
      if (f.required) b = b.min(1, "Required");
      s = b.refine(linkOk, LINK_MSG);
      break;
    }
    case "date": {
      const d = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use the date picker (YYYY-MM-DD)");
      s = f.required ? d : d.or(z.literal(""));
      break;
    }
    case "number":
      s = z.coerce.number({ invalid_type_error: "Enter a number" }).int("Whole numbers only").min(f.min ?? -1_000_000).max(f.max ?? 1_000_000);
      break;
    case "boolean":
      s = z.boolean();
      break;
    case "select":
      s = z.enum(f.options as unknown as [string, ...string[]], { errorMap: () => ({ message: "Pick one of the options" }) });
      break;
    case "tags": {
      let a = z.array(z.string().trim().min(1).max(80)).max(30);
      if (f.required) a = a.min(1, "Add at least one");
      s = a;
      break;
    }
    case "list":
      s = z.array(z.object(Object.fromEntries((f.fields ?? []).map((sf) => [sf.name, zodFor(sf)])))).max(f.maxItems ?? 20);
      break;
  }
  return f.required || f.type === "boolean" ? s : s.optional();
}

export function buildSchema(r: ResourceDef) {
  return z.object(Object.fromEntries(r.fields.map((f) => [f.name, zodFor(f)])));
}
