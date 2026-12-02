import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { getModel } from "@/lib/models";
import { resources } from "@/lib/resources";
import { buildSchema } from "@/lib/validation";
import { serialize } from "@/lib/content";
import { dbFail, fail, refreshSite, requireAdmin, sameOrigin, validationFail } from "@/lib/api-helpers";
import { defaults } from "@/data/defaults";

type Ctx = { params: { resource: string } };

// List (or the single settings document).
export async function GET(_req: Request, { params }: Ctx) {
  const denied = await requireAdmin();
  if (denied) return denied;
  const r = resources[params.resource];
  if (!r) return fail("Unknown resource", 404);
  try {
    await connectDB();
    const Model = getModel(r.key);
    if (r.singleton) {
      const doc = await Model.findOne().lean();
      return NextResponse.json({ item: { ...(defaults[r.key] as object), ...(doc ? serialize(doc as Record<string, unknown>) : {}) } });
    }
    const docs = await Model.find().sort(r.sort).lean();
    return NextResponse.json({ items: docs.map((d) => serialize(d as Record<string, unknown>, true)) });
  } catch (err) {
    return dbFail(err);
  }
}

// Create.
export async function POST(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const denied = await requireAdmin();
  if (denied) return denied;
  const r = resources[params.resource];
  if (!r) return fail("Unknown resource", 404);
  if (r.readOnly || r.singleton) return fail("Not allowed", 405);

  const parsed = buildSchema(r).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return validationFail(parsed.error);
  try {
    await connectDB();
    const doc = await getModel(r.key).create(parsed.data);
    refreshSite();
    return NextResponse.json({ item: serialize(doc.toObject() as Record<string, unknown>, true) }, { status: 201 });
  } catch (err) {
    return dbFail(err);
  }
}

// Save the single settings document (site settings, about page).
export async function PUT(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const denied = await requireAdmin();
  if (denied) return denied;
  const r = resources[params.resource];
  if (!r) return fail("Unknown resource", 404);
  if (!r.singleton) return fail("Not allowed", 405);

  const parsed = buildSchema(r).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return validationFail(parsed.error);
  try {
    await connectDB();
    const doc = await getModel(r.key).findOneAndUpdate({}, parsed.data, { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true }).lean();
    refreshSite();
    return NextResponse.json({ item: serialize(doc as Record<string, unknown>) });
  } catch (err) {
    return dbFail(err);
  }
}
