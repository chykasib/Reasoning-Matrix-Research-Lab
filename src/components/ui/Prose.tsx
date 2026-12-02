// Renders plain text from the admin: blank line = new paragraph, "## " at the start of a block = heading.
export default function Prose({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 text-lg leading-relaxed">
      {blocks.map((b, i) =>
        b.startsWith("## ") ? (
          <h2 key={i} className="pt-4 text-2xl font-bold tracking-tight">{b.slice(3)}</h2>
        ) : (
          <p key={i} className="whitespace-pre-line">{b}</p>
        )
      )}
    </div>
  );
}
