import Link from "next/link";
import { ArrowRight } from "lucide-react";

type Props = { title: string; text: string };

export default function JoinCommunity({ title, text }: Props) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-5xl rounded-2xl border border-line bg-gradient-to-br from-sky-500/15 via-card to-indigo-500/10 px-6 py-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
        <p className="mx-auto mt-4 max-w-xl text-muted">{text}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/open-positions" className="inline-flex items-center gap-2 rounded-full bg-btn px-6 py-3 text-sm font-medium text-white shadow-[0_0_24px_rgb(var(--c-accent)/0.35)] transition-transform hover:-translate-y-0.5">
            View Open Positions <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link href="/contact" className="inline-flex items-center rounded-full border border-line bg-card px-6 py-3 text-sm font-medium transition-colors hover:border-accent">
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
