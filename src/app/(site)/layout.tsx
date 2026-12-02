import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getSettings } from "@/lib/content";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <Navbar name={s.name} logoUrl={s.logoUrl} programLabel={s.programLabel} programHref={s.programHref} />
      <main id="main" className="flex-1">{children}</main>
      <Footer settings={s} />
    </>
  );
}
