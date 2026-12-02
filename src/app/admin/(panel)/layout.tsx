import AdminNav from "@/components/admin/AdminNav";
import { resources } from "@/lib/resources";

const ORDER = ["Content", "People", "Site", "Inbox"] as const;

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  const groups = ORDER.map((name) => ({
    name,
    items: Object.values(resources).filter((r) => r.group === name).map((r) => ({ key: r.key, label: r.label })),
  }));

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <aside className="border-b border-line bg-card lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <AdminNav groups={groups} />
      </aside>
      <main id="main" className="min-w-0 flex-1 p-6 lg:p-10">{children}</main>
    </div>
  );
}
