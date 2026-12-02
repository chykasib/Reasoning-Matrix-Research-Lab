import Link from "next/link";
import { BookOpen, ExternalLink, FileText } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import { getList } from "@/lib/content";

const typeCls = {
  Preprint: "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-400",
  Journal: "border-blue-500/40 bg-blue-500/10 text-blue-700 dark:text-blue-400",
  Conference: "border-violet-500/40 bg-violet-500/10 text-violet-700 dark:text-violet-400",
};

export default async function PublicationsSection() {
  const pubs = (await getList("publications")).slice(0, 3);
  if (pubs.length === 0) return null;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader icon={BookOpen} label="Research Output" title="Recent Publications" subtitle="Our latest contributions to the AI research community." />
        <ul className="mt-14 grid gap-6 md:grid-cols-3">
          {pubs.map((p) => (
            <li key={p.id} className="flex flex-col rounded-xl border border-line bg-card p-6">
              <p className="flex items-center justify-between text-sm text-muted">
                <span className="inline-flex items-center gap-2"><FileText className="h-4 w-4" aria-hidden="true" />{p.year}</span>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${typeCls[p.type]}`}>{p.type}</span>
              </p>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{p.title}</h3>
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
        <div className="mt-12 text-center">
          <Link href="/publications" className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-5 py-2.5 text-sm transition-colors hover:border-accent">
            View All Publications <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
