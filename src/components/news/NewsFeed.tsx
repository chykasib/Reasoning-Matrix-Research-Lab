"use client";

import { useMemo, useState } from "react";
import { Award, Megaphone, Newspaper, type LucideIcon } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import IconTile from "@/components/ui/IconTile";
import type { NewsCategory, NewsItem } from "@/lib/types";

const CATEGORIES: NewsCategory[] = ["Publication", "Achievement", "Announcement"];
const style: Record<NewsCategory, { icon: LucideIcon; gradient: string }> = {
  Publication: { icon: Newspaper, gradient: "from-indigo-500 to-blue-500" },
  Achievement: { icon: Award, gradient: "from-emerald-500 to-green-500" },
  Announcement: { icon: Megaphone, gradient: "from-orange-400 to-amber-500" },
};
const fmt = (d: string) => new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const yearOf = (d: string) => new Date(d).getUTCFullYear();

export default function NewsFeed({ items }: { items: NewsItem[] }) {
  const years = useMemo(() => Array.from(new Set(items.map((i) => yearOf(i.date)))).sort((a, b) => b - a), [items]);
  const [year, setYear] = useState("All Years");
  const [category, setCategory] = useState("All Categories");

  const filtered = items
    .filter((i) => (year === "All Years" || String(yearOf(i.date)) === year) && (category === "All Categories" || i.category === category))
    .sort((a, b) => b.date.localeCompare(a.date));
  const groups = years
    .map((y) => ({ year: y, items: filtered.filter((i) => yearOf(i.date) === y) }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="pb-24 pt-4">
      <div className="mx-auto max-w-3xl px-6">
        <div className="space-y-4">
          <FilterPills label="Filter by year" options={["All Years", ...years.map(String)]} value={year} onChange={setYear} />
          <FilterPills label="Filter by category" options={["All Categories", ...CATEGORIES]} value={category} onChange={setCategory} />
        </div>
        <p role="status" className="mt-6 text-center text-xs text-muted">
          Showing {filtered.length} update{filtered.length === 1 ? "" : "s"}
        </p>

        {groups.length === 0 && <p className="mt-12 text-center text-muted">No updates match these filters.</p>}

        {groups.map((g) => (
          <div key={g.year} className="mt-10">
            <h2 className="mx-auto w-fit rounded-full border border-accent/40 bg-accent/10 px-6 py-1.5 text-xl font-bold text-accent">{g.year}</h2>
            <ul className="mt-6 space-y-3">
              {g.items.map((n) => {
                const s = style[n.category];
                return (
                  <li key={n.id} className="flex gap-4 rounded-xl border border-line bg-card p-4">
                    <IconTile icon={s.icon} gradient={s.gradient} />
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-xs text-muted">
                        <time dateTime={n.date}>{fmt(n.date)}</time>
                        <span className="rounded border border-line bg-fg/5 px-1.5 py-0.5 font-mono text-[10px]">{n.category}</span>
                      </p>
                      <h3 className="mt-1 font-semibold leading-snug">{n.title}</h3>
                      {n.summary && <p className="mt-1 text-sm text-muted">{n.summary}</p>}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
