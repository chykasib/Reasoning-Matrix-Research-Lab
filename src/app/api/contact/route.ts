import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { getModel } from "@/lib/models";
import { fail, sameOrigin } from "@/lib/api-helpers";

const MAX_WORDS = 256;
const wordCount = (s: string) => (s.trim() ? s.trim().split(/\s+/).length : 0);

const schema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().email().max(254),
  subject: z.string().trim().min(1).max(150),
  message: z.string().trim().min(1).max(3000).refine((m) => wordCount(m) <= MAX_WORDS, `Message is limited to ${MAX_WORDS} words.`),
  website: z.string().optional(), // honeypot: real visitors leave this empty
});

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const first = parsed.error.issues.find((i) => i.path[0] === "message")?.message;
    return fail(first ?? "Check the form fields and try again.", 400);
  }
  const { website, ...data } = parsed.data;
  if (website) return NextResponse.json({ ok: true }, { status: 201 }); // bots: pretend success, store nothing

  try {
    await connectDB();
    await getModel("messages").create(data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("[contact] failed", err);
    return fail("Couldn't send your message right now. Try again later.", 500);
  }
}
