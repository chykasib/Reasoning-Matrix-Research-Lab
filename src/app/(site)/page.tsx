import Hero from "@/components/home/Hero";
import ResearchAreas from "@/components/home/ResearchAreas";
import NewsSection from "@/components/home/NewsSection";
import ProjectsSection from "@/components/home/ProjectsSection";
import PublicationsSection from "@/components/home/PublicationsSection";
import Newsletter from "@/components/home/Newsletter";
import { getSettings } from "@/lib/content";

export default async function Home() {
  const settings = await getSettings();
  return (
    <>
      <Hero settings={settings} />
      <ResearchAreas />
      <NewsSection />
      <ProjectsSection />
      <PublicationsSection />
      <Newsletter />
    </>
  );
}
