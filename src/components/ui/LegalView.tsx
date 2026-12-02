import { notFound } from "next/navigation";
import Prose from "@/components/ui/Prose";
import { getList } from "@/lib/content";

export async function legalTitle(slug: string) {
  return (await getList("pages")).find((p) => p.slug === slug)?.title;
}

export default async function LegalView({ slug }: { slug: string }) {
  const page = (await getList("pages")).find((p) => p.slug === slug);
  if (!page) return notFound();
  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{page.title}</h1>
      <div className="mt-10"><Prose text={page.body} /></div>
    </article>
  );
}
