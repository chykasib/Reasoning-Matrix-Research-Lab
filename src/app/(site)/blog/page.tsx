import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import BlogFeed from "@/components/blog/BlogFeed";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Blog", description: "Insights, research findings, and thought leadership from the lab." };

export default async function BlogPage() {
  const [posts, settings] = await Promise.all([getList("posts"), getSettings()]);
  return (
    <>
      <PageHero icon={BookOpen} pill="Research Blog" title="Insights &" highlight="Ideas" description={`Insights, research findings, and thought leadership from ${settings.name}.`} />
      <BlogFeed posts={posts} />
    </>
  );
}
