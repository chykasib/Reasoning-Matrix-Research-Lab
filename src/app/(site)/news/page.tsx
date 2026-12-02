import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import NewsFeed from "@/components/news/NewsFeed";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "News & Updates", description: "News, achievements, and announcements from the lab." };

export default async function NewsPage() {
  const [news, settings] = await Promise.all([getList("news"), getSettings()]);
  return (
    <>
      <PageHero icon={Newspaper} pill="Latest Updates" title="News &" highlight="Updates" description={`Stay updated with the latest achievements, publications, and announcements from ${settings.name}.`} />
      <NewsFeed items={news} />
    </>
  );
}
