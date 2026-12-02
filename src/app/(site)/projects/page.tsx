import type { Metadata } from "next";
import { Rocket } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ProjectsFeed from "@/components/projects/ProjectsFeed";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = { title: "Research Projects", description: "Projects currently underway at the lab." };

export default async function ProjectsPage() {
  const [projects, settings] = await Promise.all([getList("projects"), getSettings()]);
  return (
    <>
      <PageHero icon={Rocket} pill="Active Work" title="Research" highlight="Projects" description={`Explore the innovative projects currently underway at ${settings.name}.`} />
      <ProjectsFeed projects={projects} />
    </>
  );
}
