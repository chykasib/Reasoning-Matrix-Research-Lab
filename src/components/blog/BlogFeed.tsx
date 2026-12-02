"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calendar, User } from "lucide-react";
import FilterPills from "@/components/ui/FilterPills";
import { BLOG_CATEGORIES } from "@/lib/constants";
import type { BlogPost } from "@/lib/types";
import { badgeCls, fmtDate } from "./categoryBadge";

export default function BlogFeed({ posts }: { posts: BlogPost[] }) {
  const [category, setCategory] = useState("All Posts");
  const filtered = posts
    .filter((p) => category === "All Posts" || p.category === category)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <section className="pb-24 pt-4">
      <div className="mx-auto max-w-6xl px-6">
        <FilterPills label="Filter by category" options={["All Posts", ...BLOG_CATEGORIES]} value={category} onChange={setCategory} />
        <p role="status" className="mt-6 text-center text-xs text-muted">
          Showing {filtered.length} post{filtered.length === 1 ? "" : "s"}
        </p>

        {filtered.length === 0 && <p className="mt-12 text-center text-muted">No posts in this category yet.</p>}

        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <li key={p.id} className="flex flex-col overflow-hidden rounded-xl border border-line bg-card">
              <div className="relative aspect-[16/9] bg-gradient-to-br from-blue-700 to-indigo-800">
                {p.coverUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.coverUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span aria-hidden="true" className="flex h-full items-center justify-center text-xl font-semibold text-white/90">Cover image</span>
                )}
                <span className={`absolute right-3 top-3 rounded-full px-3 py-1 text-[11px] font-semibold text-white ${badgeCls[p.category]}`}>{p.category}</span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-semibold leading-snug">{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.excerpt}</p>
                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" aria-hidden="true" />{p.author}</span>
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" aria-hidden="true" /><time dateTime={p.date}>{fmtDate(p.date)}</time></span>
                </p>
                <Link href={`/blog/${p.slug}`} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline">
                  Read More <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">: {p.title}</span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
