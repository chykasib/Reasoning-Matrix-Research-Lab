import SectionHeader from "@/components/ui/SectionHeader";
import IconTile from "@/components/ui/IconTile";
import { areaIcons } from "@/components/ui/icons";
import { gradients } from "@/lib/constants";
import type { InfoCard } from "@/lib/types";

export default function CoreValues({ values }: { values: InfoCard[] }) {
  if (values.length === 0) return null;
  return (
    <section className="py-20">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader label="Our Principles" title="Core Values" />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="flex flex-col items-center rounded-xl border border-line bg-card p-6 text-center">
              <IconTile icon={areaIcons[v.icon] ?? areaIcons.lightbulb} gradient={gradients[v.color] ?? gradients.blue} />
              <h3 className="mt-4 font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{v.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
