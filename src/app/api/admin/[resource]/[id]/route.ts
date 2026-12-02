import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { getModel } from "@/lib/models";
import { resources } from "@/lib/resources";
import { buildSchema } from "@/lib/validation";
import { serialize } from "@/lib/content";
import { dbFail, fail, refreshSite, requireAdmin, sameOrigin, validationFail } from "@/lib/api-helpers";

type Ctx = { params: { resource: string; id: string } };

// Update one item.
export async function PUT(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const denied = await requireAdmin();
  if (denied) return denied;
  const r = resources[params.resource];
  if (!r) return fail("Unknown resource", 404);
  if (r.readOnly || r.singleton) return fail("Not allowed", 405);
  if (!isValidObjectId(params.id)) return fail("Not found", 404);

  const parsed = buildSchema(r).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return validationFail(parsed.error);
  try {
    await connectDB();
    const doc = await getModel(r.key).findByIdAndUpdate(params.id, parsed.data, { new: true, runValidators: true }).lean();
    if (!doc) return fail("Not found", 404);
    refreshSite();
    return NextResponse.json({ item: serialize(doc as Record<string, unknown>, true) });
  } catch (err) {
    return dbFail(err);
  }
}

// Delete one item.
export async function DELETE(req: Request, { params }: Ctx) {
  if (!sameOrigin(req)) return fail("Bad origin", 403);
  const denied = await requireAdmin();
  if (denied) return denied;
  const r = resources[params.resource];
  if (!r) return fail("Unknown resource", 404);
  if (r.singleton) return fail("Not allowed", 405);
  if (!isValidObjectId(params.id)) return fail("Not found", 404);
  try {
    await connectDB();
    const res = await getModel(r.key).findByIdAndDelete(params.id);
    if (!res) return fail("Not found", 404);
    refreshSite();
    return NextResponse.json({ ok: true });
  } catch (err) {
    return dbFail(err);
  }
}
