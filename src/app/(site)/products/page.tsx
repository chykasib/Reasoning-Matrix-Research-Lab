import type { Metadata } from "next";
import { ArrowRight, Box } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import IconTile from "@/components/ui/IconTile";
import { getList } from "@/lib/content";

export const metadata: Metadata = { title: "Products", description: "Tools and solutions built by the lab." };

export default async function ProductsPage() {
  const products = await getList("products");
  return (
    <>
      <PageHero icon={Box} pill="What We Build" title="Our" highlight="Products" description="Tools and solutions that turn our research into something people can use." />
      <section className="pb-24 pt-4">
        {products.length === 0 && <p className="text-center text-muted">Products will be listed here soon.</p>}
        <ul className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.id} className="flex flex-col rounded-xl border border-line bg-card p-6">
              <p className="flex items-start justify-between">
                <IconTile icon={Box} gradient="from-indigo-500 to-blue-500" />
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${p.status === "Available" ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400" : "border-orange-500/40 bg-orange-500/10 text-orange-700 dark:text-orange-400"}`}>{p.status}</span>
              </p>
              <h2 className="mt-5 font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
              {p.url && (
                <a href={p.url} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm text-accent hover:underline">
                  Learn more <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" /><span className="sr-only">: {p.title}</span>
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
