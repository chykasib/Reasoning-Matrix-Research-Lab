import type { LucideIcon } from "lucide-react";

type Props = { icon?: LucideIcon; pill: string; title: string; highlight?: string; description?: string };

// Header band used at the top of every inner page.
export default function PageHero({ icon: Icon, pill, title, highlight, description }: Props) {
  return (
    <section className="bg-gradient-to-b from-hero to-bg">
      <div className="mx-auto max-w-4xl px-6 pb-20 pt-16 text-center md:pb-24 md:pt-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm">
          {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
          {pill}
        </p>
        <h1 className="mt-8 text-4xl font-bold tracking-tight md:text-6xl">
          {title}
          {highlight && (
            <>
              {" "}
              <span className="bg-gradient-to-r from-[#22b8ff] to-[#7c8cff] bg-clip-text text-transparent">{highlight}</span>
            </>
          )}
        </h1>
        {description && <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">{description}</p>}
      </div>
    </section>
  );
}
