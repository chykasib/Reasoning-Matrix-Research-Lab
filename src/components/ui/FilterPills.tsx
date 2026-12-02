"use client";

type Props = { label: string; options: string[]; value: string; onChange: (v: string) => void; showLabel?: boolean };

export default function FilterPills({ label, options, value, onChange, showLabel }: Props) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center justify-center gap-2">
      {showLabel && <span className="mr-1 text-xs text-muted">{label}:</span>}
      {options.map((o) => (
        <button
          key={o}
          type="button"
          aria-pressed={value === o}
          onClick={() => onChange(o)}
          className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
            value === o ? "bg-btn text-white" : "border border-line bg-card hover:border-accent"
          }`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}
