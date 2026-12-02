import type { LucideIcon } from "lucide-react";

type Props = { icon?: LucideIcon; label: string; title: string; subtitle?: string };

export default function SectionHeader({ icon: Icon, label, title, subtitle }: Props) {
  return (
    <div className="text-center">
      <p className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-1.5 text-sm text-muted">
        {Icon && <Icon className="h-3.5 w-3.5" aria-hidden="true" />}
        {label}
      </p>
      <h2 className="mt-6 text-4xl font-bold tracking-tight md:text-5xl">{title}</h2>
      {subtitle && <p className="mx-auto mt-4 max-w-2xl text-muted">{subtitle}</p>}
    </div>
  );
}
