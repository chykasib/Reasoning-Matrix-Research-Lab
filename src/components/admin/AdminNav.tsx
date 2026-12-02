"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ExternalLink, LayoutDashboard, LogOut } from "lucide-react";

type Group = { name: string; items: { key: string; label: string }[] };

export default function AdminNav({ groups }: { groups: Group[] }) {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const link = (active: boolean) =>
    `block rounded-lg px-3 py-2 text-sm transition-colors ${active ? "bg-fg/10 font-medium" : "text-muted hover:bg-fg/5 hover:text-fg"}`;

  return (
    <nav aria-label="Admin" className="flex h-full flex-col gap-6 p-5">
      <Link
        href="/admin"
        className={`${link(pathname === "/admin")} inline-flex items-center gap-2`}
      >
        <LayoutDashboard className="h-4 w-4" aria-hidden="true" /> Dashboard
      </Link>
      {groups.map((g) => (
        <div key={g.name}>
          <p className="px-3 text-xs font-semibold uppercase tracking-wide text-muted">
            {g.name}
          </p>
          <ul className="mt-2 space-y-1">
            {g.items.map((i) => (
              <li key={i.key}>
                <Link
                  href={`/admin/${i.key}`}
                  aria-current={
                    pathname === `/admin/${i.key}` ? "page" : undefined
                  }
                  className={link(pathname === `/admin/${i.key}`)}
                >
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="mt-auto space-y-1 border-t border-line pt-4">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className={`${link(false)} inline-flex w-full items-center gap-2`}
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> View site
        </a>
        <button
          type="button"
          onClick={logout}
          className={`${link(false)} inline-flex w-full items-center gap-2 text-left`}
        >
          <LogOut className="h-4 w-4" aria-hidden="true" /> Log out
        </button>
      </div>
    </nav>
  );
}
