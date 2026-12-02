import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import type { ZodError } from "zod";
import { COOKIE, verifySession } from "./auth";

export const fail = (error: string, status = 400, extra: Record<string, unknown> = {}) =>
  NextResponse.json({ error, ...extra }, { status });

// Second check inside each handler (the middleware is the first).
export async function requireAdmin() {
  const token = cookies().get(COOKIE)?.value;
  if (!token || !(await verifySession(token))) return fail("Unauthorized", 401);
  return null;
}

// Browsers send Origin on cross-site writes; reject it when it does not match this site.
export function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.get("host"); } catch { return false; }
}

export function validationFail(err: ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const i of err.issues) fieldErrors[i.path.join(".")] ??= i.message;
  return fail("Please fix the highlighted fields.", 400, { fieldErrors });
}

export function dbFail(err: unknown) {
  const e = err as { code?: number; name?: string; keyPattern?: Record<string, unknown>; message?: string };
  if (e.code === 11000) {
    const field = Object.keys(e.keyPattern ?? {})[0] ?? "";
    return fail("That value is already used.", 409, { fieldErrors: field ? { [field]: "Must be unique" } : {} });
  }
  if (e.name === "ValidationError" || e.name === "CastError") return fail("Invalid data.", 400);
  console.error("[api] database error", err);
  return fail("Something went wrong. Try again.", 500);
}

// Make the public pages show the change right away.
export const refreshSite = () => revalidatePath("/", "layout");
