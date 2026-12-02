import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import NetworkBackground from "./NetworkBackground";
import Typewriter from "./Typewriter";

export default function Hero({ settings: s }: { settings: SiteSettings }) {
  const stats = (s.paperStats ?? []) as Array<{
    label: string;
    count: string | number;
    detail?: string;
  }>;
  return (
    <section className="relative overflow-hidden bg-hero">
      <NetworkBackground />
      <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm">
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
          {s.name}
        </p>
        <h1 className="mt-8 text-5xl font-extrabold leading-[1.1] tracking-tight md:text-7xl">
          {s.heroTitle}
          <br />
          <span className="bg-gradient-to-r from-[#22b8ff] to-[#7c8cff] bg-clip-text text-transparent">
            {s.heroHighlight}
          </span>
        </h1>
        {s.heroPhrases.length > 0 && (
          <p className="mt-10 font-mono text-lg text-accent">
            <span aria-hidden="true" className="text-muted">
              &gt;{" "}
            </span>
            <Typewriter phrases={s.heroPhrases} />
          </p>
        )}
        <p className="mx-auto mt-8 max-w-2xl text-lg text-muted">
          {s.heroDescription}
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/#research"
            className="inline-flex items-center gap-2 rounded-full bg-btn px-6 py-3 font-medium text-white shadow-[0_0_24px_rgb(var(--c-accent)/0.35)] transition-transform hover:-translate-y-0.5"
          >
            Explore Research{" "}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/admin"
            className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-6 py-3 font-medium transition-colors hover:border-accent"
          >
            Lab Portal <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {stats.length > 0 && (
          <ul className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 md:grid-cols-4">
            {stats.map((x, i) => (
              <li
                key={`${x.label}-${i}`}
                className="rounded-xl border border-line bg-card/70 p-5 backdrop-blur"
              >
                <p className="text-4xl font-bold tracking-tight">{x.count}</p>
                <p className="mt-1 text-sm font-medium">{x.label}</p>
                {x.detail && (
                  <p className="mt-0.5 font-mono text-xs text-muted">
                    {x.detail}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
