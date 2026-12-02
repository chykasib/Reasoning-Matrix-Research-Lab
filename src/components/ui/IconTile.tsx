import type { LucideIcon } from "lucide-react";

export default function IconTile({ icon: Icon, gradient }: { icon: LucideIcon; gradient: string }) {
  return (
    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${gradient}`}>
      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
    </span>
  );
}
