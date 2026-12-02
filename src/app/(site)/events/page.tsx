import type { Metadata } from "next";
import { Calendar, ExternalLink, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import { getList, getSettings } from "@/lib/content";
import type { LabEvent } from "@/lib/types";

export const metadata: Metadata = { title: "Events", description: "Seminars, workshops, and conferences." };

function EventList({ items }: { items: LabEvent[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((e) => {
        const d = new Date(e.date);
        return (
          <li key={e.id} className="flex gap-5 rounded-xl border border-line bg-card p-5">
            <time dateTime={e.date} className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-accent/10 text-accent">
              <span className="text-xs font-semibold uppercase">{d.toLocaleDateString("en-US", { month: "short", timeZone: "UTC" })}</span>
              <span className="text-2xl font-bold leading-none">{d.getUTCDate()}</span>
            </time>
            <div className="min-w-0">
              <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span className="rounded border border-line bg-fg/5 px-1.5 py-0.5 font-mono text-[10px]">{e.type}</span>
                <span>{d.getUTCFullYear()}</span>
              </p>
              <h3 className="mt-1 font-semibold leading-snug">{e.title}</h3>
              {e.summary && <p className="mt-1 text-sm text-muted">{e.summary}</p>}
              <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" aria-hidden="true" />{e.location}</span>
                {e.link && (
                  <a href={e.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-accent hover:underline">
                    More info <ExternalLink className="h-3 w-3" aria-hidden="true" /><span className="sr-only">: {e.title}</span>
                  </a>
                )}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default async function EventsPage() {
  const [events, settings] = await Promise.all([getList("events"), getSettings()]);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => e.date < today).sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <PageHero icon={Calendar} pill="Events" title="Lab" highlight="Events" description={`Seminars, workshops, and conferences from ${settings.name}.`} />
      <section className="pb-24 pt-4">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-2xl font-bold">Upcoming</h2>
          {upcoming.length ? <EventList items={upcoming} /> : <p className="mt-4 text-muted">No upcoming events right now.</p>}
          <h2 className="mt-14 text-2xl font-bold">Past events</h2>
          {past.length ? <EventList items={past} /> : <p className="mt-4 text-muted">No past events yet.</p>}
        </div>
      </section>
    </>
  );
}
