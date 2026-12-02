import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import IconTile from "@/components/ui/IconTile";
import { areaIcons } from "@/components/ui/icons";
import ResearchAreas from "@/components/home/ResearchAreas";
import CoreValues from "@/components/about/CoreValues";
import JoinCommunity from "@/components/ui/JoinCommunity";
import { gradients } from "@/lib/constants";
import { getAbout, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "About", description: "Our philosophy, research areas, and values." };

export default async function AboutPage() {
  const [about, settings] = await Promise.all([getAbout(), getSettings()]);
  return (
    <>
      <PageHero pill={`About ${settings.name}`} title={about.headline} highlight={about.highlight} description={about.description} />

      {about.cards.length > 0 && (
        <section className="pb-20 pt-12">
          <ul className="mx-auto grid max-w-4xl gap-6 px-6 md:grid-cols-2">
            {about.cards.map((c) => (
              <li key={c.title} className="rounded-xl border border-line bg-card p-8">
                <IconTile icon={areaIcons[c.icon] ?? areaIcons.target} gradient={gradients[c.color] ?? gradients.blue} />
                <h2 className="mt-6 text-xl font-semibold">{c.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      <ResearchAreas />
      <CoreValues values={about.values} />
      <JoinCommunity title={about.ctaTitle} text={about.ctaText} />
    </>
  );
}
