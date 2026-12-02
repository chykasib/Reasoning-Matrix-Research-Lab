import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { COOKIE, createSession } from "@/lib/auth";
import { fail, sameOrigin } from "@/lib/api-helpers";

const schema = z.object({ email: z.string().trim().max(254), password: z.string().max(200) });

// Compare without leaking length or timing.
const safeEqual = (a: string, b: string) =>
  timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest());

// Simple in-memory limit: 5 tries per 15 minutes per address (per server instance).
const tries = new Map<string, { count: number; reset: number }>();
const WINDOW = 15 * 60 * 1000;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);

  const { ADMIN_EMAIL, ADMIN_PASSWORD, AUTH_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !AUTH_SECRET || AUTH_SECRET.length < 32) {
    return fail("Admin login is not set up. Set ADMIN_EMAIL, ADMIN_PASSWORD and AUTH_SECRET (32+ characters) in .env.local.", 500);
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const now = Date.now();
  const entry = tries.get(ip);
  if (entry && entry.reset > now && entry.count >= 5) return fail("Too many attempts. Try again in a few minutes.", 429);

  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Enter your email and password.", 400);

  const emailOk = safeEqual(parsed.data.email.toLowerCase(), ADMIN_EMAIL.toLowerCase());
  const passOk = safeEqual(parsed.data.password, ADMIN_PASSWORD);
  if (!(emailOk && passOk)) {
    tries.set(ip, entry && entry.reset > now ? { ...entry, count: entry.count + 1 } : { count: 1, reset: now + WINDOW });
    return fail("Wrong email or password.", 401);
  }

  tries.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, await createSession(ADMIN_EMAIL), {
    httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", path: "/", maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
