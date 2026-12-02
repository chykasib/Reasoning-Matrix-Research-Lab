import type { Metadata } from "next";
import { ArrowRight, Briefcase, MapPin } from "lucide-react";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Open Positions", description: "Join the lab: current openings." };

export default async function OpenPositionsPage() {
  const [positions, settings] = await Promise.all([getList("positions"), getSettings()]);
  return (
    <>
      <PageHero icon={Briefcase} pill="Join Us" title="Open" highlight="Positions" description={`Students, interns, and collaborators are welcome at ${settings.name}. Find a role below.`} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-3xl px-6">
          {positions.length === 0 && (
            <div className="rounded-xl border border-line bg-card p-8 text-center">
              <p className="font-semibold">No open positions right now.</p>
              <p className="mt-2 text-sm text-muted">You can still introduce yourself. We read every message.</p>
              <Link href="/contact" className="mt-5 inline-flex items-center gap-2 rounded-full bg-btn px-5 py-2.5 text-sm font-medium text-white">
                Contact us <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
          <ul className="space-y-4">
            {positions.map((p) => (
              <li key={p.id} className="flex flex-col gap-4 rounded-xl border border-line bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="flex flex-wrap items-center gap-3 text-xs text-muted">
                    <span className="rounded-full border border-sky-500/40 bg-sky-500/10 px-2.5 py-0.5 font-medium text-sky-700 dark:text-sky-400">{p.type}</span>
                    <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{p.location}</span>
                  </p>
                  <h2 className="mt-3 text-xl font-semibold">{p.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                </div>
                <a
                  href={p.applyUrl || `mailto:${settings.email}?subject=${encodeURIComponent(`Application: ${p.title}`)}`}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-btn px-5 py-2.5 text-sm font-medium text-white"
                >
                  Apply <ArrowRight className="h-4 w-4" aria-hidden="true" /><span className="sr-only"> for {p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
