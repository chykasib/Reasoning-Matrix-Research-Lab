"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import { pubTypeCls } from "@/components/ui/badges";
import { PUB_TYPES } from "@/lib/constants";
import type { Publication } from "@/lib/types";

export default function PublicationsFeed({ publications }: { publications: Publication[] }) {
  const years = Array.from(new Set(publications.map((p) => p.year))).sort((a, b) => b - a).map(String);
  const [type, setType] = useState("All");
  const [year, setYear] = useState("All");

  const filtered = publications
    .filter((p) => (type === "All" || p.type === type) && (year === "All" || String(p.year) === year))
    .sort((a, b) => b.year - a.year);

  return (
    <section className="pb-24 pt-4">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          <FilterPills label="Type" showLabel options={["All", ...PUB_TYPES]} value={type} onChange={setType} />
          <FilterPills label="Year" showLabel options={["All", ...years]} value={year} onChange={setYear} />
        </div>
        <p role="status" className="mt-8 text-center text-xs text-muted">
          Showing {filtered.length} publication{filtered.length === 1 ? "" : "s"}
        </p>

        {filtered.length === 0 && <p className="mt-12 text-center text-muted">No publications match these filters.</p>}

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id} className="flex flex-col rounded-xl border border-line bg-card p-6">
              <p className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted">{p.year}</span>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${pubTypeCls[p.type]}`}>{p.type}</span>
              </p>
              <h2 className="mt-4 text-base font-semibold leading-snug">{p.title}</h2>
              <p className="mt-3 line-clamp-2 text-sm text-muted">{p.authors}</p>
              <p className="mt-2 text-sm text-accent">{p.venue}, {p.year}</p>
              {p.url && (
                <div className="mt-auto pt-6">
                  <div className="border-t border-line pt-4">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
                      Read Paper <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">: {p.title}</span>
                    </a>
                  </div>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
