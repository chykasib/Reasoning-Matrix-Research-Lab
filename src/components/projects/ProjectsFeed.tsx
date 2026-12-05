"use client";

import { useState } from "react";
import FilterPills from "@/components/ui/FilterPills";
import { statusCls } from "@/components/ui/badges";
import type { Project } from "@/lib/types";

export default function ProjectsFeed({ projects }: { projects: Project[] }) {
  const fields = Array.from(new Set(projects.map((p) => p.field)));
  const [field, setField] = useState("All");
  const filtered = projects.filter((p) => field === "All" || p.field === field);

  return (
    <section className="pb-24 pt-4">
      <div className="mx-auto max-w-6xl px-6">
        <FilterPills
          label="Filter by field"
          options={["All", ...fields]}
          value={field}
          onChange={setField}
        />
        <p role="status" className="sr-only">
          Showing {filtered.length} project{filtered.length === 1 ? "" : "s"}
        </p>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li
              key={p.id}
              className="rounded-xl border border-line bg-card p-6"
            >
              <p className="flex flex-wrap items-center gap-2 text-xs">
                <span
                  className={`rounded-full border px-2.5 py-0.5 font-medium ${statusCls[p.status]}`}
                >
                  {p.status}
                </span>
                <span className="rounded-md bg-fg/5 px-2 py-1 font-mono text-[11px] text-muted">
                  {p.field}
                </span>
              </p>
              <h2 className="mt-5 text font-bold leading-snug">{p.title}</h2>
              <p className="mt-3 line-clamp-5 text-sm leading-relaxed text-muted">
                {p.summary}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
