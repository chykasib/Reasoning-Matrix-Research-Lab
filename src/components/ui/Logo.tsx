type Props = { name: string; logoUrl?: string };

// Shows the uploaded logo link, or a placeholder mark until one is set in /admin.
export default function Logo({ name, logoUrl }: Props) {
  return (
    <span className="inline-flex items-center gap-3">
      {logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={logoUrl} width={36} height={36} alt="" className="h-9 w-9 object-contain" />
      ) : (
        <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-sky-500 to-indigo-600">
          <span className="h-3.5 w-3.5 rounded-full border-2 border-white/90" />
        </span>
      )}
      <span className="text-lg font-bold tracking-tight">{name}</span>
    </span>
  );
}
