import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { getModel } from "@/lib/models";
import { fail, sameOrigin } from "@/lib/api-helpers";

const schema = z.object({ email: z.string().trim().toLowerCase().email().max(254) });

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return fail("Enter a valid email address.", 400);
  try {
    await connectDB();
    // Upsert so signing up twice is not an error.
    await getModel("subscribers").updateOne({ email: parsed.data.email }, { $setOnInsert: { email: parsed.data.email } }, { upsert: true });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[subscribe] failed", err);
    return fail("Couldn't subscribe right now. Try again later.", 500);
  }
}
