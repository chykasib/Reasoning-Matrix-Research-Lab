import Link from "next/link";
import { connectDB } from "@/lib/mongodb";
import { getModel } from "@/lib/models";
import { resources } from "@/lib/resources";

export const dynamic = "force-dynamic";

async function counts() {
  try {
    await connectDB();
    const entries = await Promise.all(
      Object.values(resources).filter((r) => !r.singleton).map(async (r) => [r.key, await getModel(r.key).estimatedDocumentCount()] as const)
    );
    return Object.fromEntries(entries) as Record<string, number>;
  } catch {
    return null;
  }
}

export default async function Dashboard() {
  const c = await counts();
  const dbOk = c !== null;
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-muted">Everything on the public site is edited here. Changes appear on the site right after you save.</p>

      {!dbOk && (
        <div role="alert" className="mt-6 rounded-xl border border-orange-500/40 bg-orange-500/10 p-5 text-sm">
          <p className="font-semibold">The database is not connected.</p>
          <p className="mt-1 text-muted">Set MONGODB_URI in .env.local and restart. Until then the public site shows placeholder content and saving is not possible.</p>
        </div>
      )}
      {dbOk && Object.values(c).every((n) => n === 0) && (
        <div className="mt-6 rounded-xl border border-sky-500/40 bg-sky-500/10 p-5 text-sm">
          <p className="font-semibold">The database is empty.</p>
          <p className="mt-1 text-muted">Run <code className="rounded bg-fg/10 px-1.5 py-0.5 font-mono">npm run seed</code> to load the starter content, then replace it with your own.</p>
        </div>
      )}

      <ul className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Object.values(resources).map((r) => (
          <li key={r.key}>
            <Link href={`/admin/${r.key}`} className="block h-full rounded-xl border border-line bg-card p-5 transition-colors hover:border-accent">
              <p className="flex items-baseline justify-between gap-3">
                <span className="font-semibold">{r.label}</span>
                {!r.singleton && <span className="font-mono text-sm text-muted">{c ? c[r.key] : "-"}</span>}
              </p>
              <p className="mt-2 text-sm text-muted">{r.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
