import type { Metadata } from "next";
import { Database, Globe, Wrench } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeader from "@/components/ui/SectionHeader";
import ResourceGrid from "@/components/ui/ResourceGrid";
import { getList } from "@/lib/content";

export const metadata: Metadata = { title: "Datasets & Tools", description: "Open-source datasets, benchmarks, and research tools." };

export default async function DatasetsPage() {
  const items = await getList("datasets");
  const datasets = items.filter((i) => i.kind === "Dataset");
  const tools = items.filter((i) => i.kind === "Tool");

  return (
    <>
      <PageHero
        icon={Globe}
        pill="Open Source"
        title="Datasets &"
        highlight="Tools"
        description="Open-source datasets, benchmarks, and research tools built by our lab, free for the community to use, extend, and contribute to."
      />
      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader icon={Database} label="Open Datasets" title="Datasets" subtitle="Curated, annotated datasets for training and evaluating AI models across NLP, computer vision, and healthcare." />
          <ResourceGrid items={datasets} icon={Database} gradient="from-emerald-400 to-green-500" />
        </div>
      </section>
      <section className="pb-24 pt-8">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader icon={Wrench} label="Research Tools" title="Tools" subtitle="Software we use in our own research and share so others can build on it." />
          <ResourceGrid items={tools} icon={Wrench} gradient="from-sky-500 to-blue-500" />
        </div>
      </section>
    </>
  );
}
