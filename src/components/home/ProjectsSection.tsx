import Link from "next/link";
import { ExternalLink, Rocket } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { statusCls } from "@/components/ui/badges";
import { getList } from "@/lib/content";

export default async function ProjectsSection() {
  const projects = (await getList("projects")).slice(0, 3);
  if (projects.length === 0) return null;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader icon={Rocket} label="Active Work" title="Ongoing Projects" subtitle="Research initiatives pushing the boundaries of what AI can do." />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {projects.map((p) => (
            <li key={p.id} className="rounded-xl border border-line bg-card p-6">
              <p className="flex items-center justify-between gap-3 text-xs">
                <span className={`rounded-full border px-2.5 py-0.5 font-medium ${statusCls[p.status]}`}>{p.status}</span>
                <span className="text-right text-muted">{p.field}</span>
              </p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
              <p className="mt-3 line-clamp-6 text-sm leading-relaxed text-muted">{p.summary}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link href="/projects" className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm transition-colors hover:border-accent">
            View All Projects <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
