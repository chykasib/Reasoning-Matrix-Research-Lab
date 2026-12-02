import { NextResponse } from "next/server";
import { COOKIE } from "@/lib/auth";
import { fail, sameOrigin } from "@/lib/api-helpers";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE, "", { httpOnly: true, sameSite: "lax", path: "/", maxAge: 0 });
  return res;
}
