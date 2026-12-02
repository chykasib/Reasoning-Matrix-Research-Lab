import Link from "next/link";
import { ExternalLink, Newspaper } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import IconTile from "@/components/ui/IconTile";
import { getList } from "@/lib/content";

const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });

export default async function NewsSection() {
  const news = (await getList("news")).slice(0, 3);
  if (news.length === 0) return null;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader icon={Newspaper} label="Latest Updates" title="Recent News" subtitle="Stay informed about the latest developments and achievements from our lab." />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <li key={n.id} className="rounded-xl border border-line bg-card p-6">
              <p className="flex items-center gap-3 text-sm text-muted">
                <IconTile icon={Newspaper} gradient="from-blue-500 to-indigo-500" />
                <time dateTime={n.date}>{fmt(n.date)}</time>
              </p>
              <h3 className="mt-5 font-semibold leading-snug">{n.title}</h3>
              {n.summary && <p className="mt-3 text-sm text-muted">{n.summary}</p>}
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/news" className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm transition-colors hover:border-accent">
            View All News <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
