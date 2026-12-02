import { Lightbulb } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import IconTile from "@/components/ui/IconTile";
import { areaIcons } from "@/components/ui/icons";
import { gradients } from "@/lib/constants";
import { getList } from "@/lib/content";

export default async function ResearchAreas() {
  const areas = await getList("areas");
  if (areas.length === 0) return null;
  return (
    <section id="research" className="scroll-mt-20 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader icon={Lightbulb} label="What We Do" title="Core Research Areas" subtitle="Pushing the boundaries of AI to build technologies that are transparent, interpretable, and impactful." />
        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((a) => (
            <li key={a.id} className="rounded-xl border border-line bg-card p-7">
              <IconTile icon={areaIcons[a.icon] ?? areaIcons.sparkles} gradient={gradients[a.color] ?? gradients.blue} />
              <h3 className="mt-5 text-lg font-semibold">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{a.summary}</p>
              {a.tags.length > 0 && (
                <ul className="mt-5 flex flex-wrap gap-2">
                  {a.tags.map((t) => (<li key={t} className="rounded-md bg-fg/5 px-2 py-1 font-mono text-[11px] text-muted">{t}</li>))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
