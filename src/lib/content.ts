import { cache } from "react";
import { connectDB } from "./mongodb";
import { getModel } from "./models";
import { defaults } from "@/data/defaults";
import type { About, ListMap, SingletonMap, SiteSettings } from "./types";
import { resources } from "./resources";

type Raw = Record<string, unknown>;

export function serialize(doc: Raw, keepDates = false): Raw {
  const { _id, __v, createdAt, updatedAt, ...rest } = doc as Raw & { _id: unknown };
  const out: Raw = { ...rest, id: String(_id) };
  if (keepDates) {
    if (createdAt) out.createdAt = new Date(createdAt as string).toISOString();
    if (updatedAt) out.updatedAt = new Date(updatedAt as string).toISOString();
  }
  return out;
}

const PUBLIC_FILTER: Record<string, Raw> = {
  posts: { published: { $ne: false } },
  positions: { active: { $ne: false } },
};

// Reads a list from MongoDB. If the database is not configured or not reachable, falls back to the placeholder content.
export async function getList<K extends keyof ListMap>(key: K): Promise<ListMap[K][]> {
  try {
    await connectDB();
    const docs = await getModel(key).find(PUBLIC_FILTER[key] ?? {}).sort(resources[key].sort).lean();
    return docs.map((d) => serialize(d as Raw)) as unknown as ListMap[K][];
  } catch (err) {
    console.warn(`[content] using placeholder data for "${key}":`, (err as Error).message);
    const rows: Raw[] = (defaults[key] as Raw[]).map((row, i) => ({ id: `${key}-${i}`, ...row }));
    return rows.filter((r) => r.published !== false && r.active !== false) as unknown as ListMap[K][];
  }
}

async function getSingleton<K extends keyof SingletonMap>(key: K): Promise<SingletonMap[K]> {
  const base = defaults[key] as Raw;
  try {
    await connectDB();
    const doc = await getModel(key).findOne().lean();
    return { ...base, ...(doc ? serialize(doc as Raw) : {}) } as unknown as SingletonMap[K];
  } catch (err) {
    console.warn(`[content] using placeholder data for "${key}":`, (err as Error).message);
    return base as unknown as SingletonMap[K];
  }
}

// cache() = one database read per request, even when the layout and the page both ask.
export const getSettings = cache((): Promise<SiteSettings> => getSingleton("site"));
export const getAbout = cache((): Promise<About> => getSingleton("about"));
