import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import PublicationsFeed from "@/components/publications/PublicationsFeed";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Publications", description: "Research papers and outputs from the lab." };

export default async function PublicationsPage() {
  const [pubs, settings] = await Promise.all([getList("publications"), getSettings()]);
  return (
    <>
      <PageHero icon={BookOpen} pill="Research Output" title="Our" highlight="Publications" description={`Explore the current research contributions and innovations from ${settings.name}.`} />
      <PublicationsFeed publications={pubs} />
    </>
  );
}
