import { ExternalLink, type LucideIcon } from "lucide-react";
import IconTile from "@/components/ui/IconTile";
import type { DatasetItem } from "@/lib/types";

const badge = {
  Dataset: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Tool: "border-sky-500/40 bg-sky-500/10 text-sky-700 dark:text-sky-400",
};

type Props = { items: DatasetItem[]; icon: LucideIcon; gradient: string };

export default function ResourceGrid({ items, icon, gradient }: Props) {
  if (items.length === 0) return <p className="mt-14 text-center text-muted">Nothing here yet.</p>;
  return (
    <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((r) => (
        <li key={r.id} className="flex flex-col rounded-xl border border-line bg-card p-6">
          <p className="flex items-start justify-between">
            <IconTile icon={icon} gradient={gradient} />
            <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${badge[r.kind]}`}>{r.kind}</span>
          </p>
          <h3 className="mt-5 font-semibold">{r.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{r.description}</p>
          {r.url && (
            <a href={r.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-accent hover:underline">
              View {r.kind.toLowerCase()} <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">: {r.title}</span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
