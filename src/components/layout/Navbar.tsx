"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, BookOpen, Box, Briefcase, Calendar, ChevronDown, FileText, Globe, Menu, Newspaper, Rocket, User, Users, X, type LucideIcon } from "lucide-react";
import { siteConfig, type NavItem } from "@/config/site";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "./ThemeToggle";

const navIcons: Record<string, LucideIcon> = {
  news: Newspaper, calendar: Calendar, book: BookOpen, rocket: Rocket, box: Box,
  file: FileText, globe: Globe, user: User, users: Users, briefcase: Briefcase,
};

type Props = { name: string; logoUrl?: string; programLabel: string; programHref: string };

export default function Navbar({ name, logoUrl, programLabel, programHref }: Props) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => { setOpenGroup(null); setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    const onDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpenGroup(null); setMobileOpen(false); } };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); document.removeEventListener("keydown", onKey); };
  }, []);

  const isActive = (item: NavItem) => {
    if (item.href) return item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
    return !!item.children?.some((c) => pathname.startsWith(c.href));
  };

  const itemCls = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-fg/5 ${active ? "bg-fg/10 text-fg" : "text-muted hover:text-fg"}`;

  return (
    <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-bg/80 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" aria-label={`${name}, home`}><Logo name={name} logoUrl={logoUrl} /></Link>

        {/* Desktop */}
        <ul className="hidden items-center gap-1 xl:flex">
          {siteConfig.nav.map((item) => (
            <li key={item.label} className="relative">
              {item.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={openGroup === item.label}
                    onClick={() => setOpenGroup(openGroup === item.label ? null : item.label)}
                    className={itemCls(isActive(item))}
                  >
                    {item.label}
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${openGroup === item.label ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {openGroup === item.label && (
                      <motion.ul
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.12 }}
                        className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-line bg-card p-2 shadow-xl"
                      >
                        {item.children.map((c) => (
                          <li key={c.href + c.label}>
                            <Link href={c.href} className="flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-fg/5">
                              {c.icon && navIcons[c.icon] && (() => { const Icon = navIcons[c.icon!]; return <Icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />; })()}
                              <span>
                                <span className="block text-sm font-medium">{c.label}</span>
                                {c.description && <span className="block text-xs text-muted">{c.description}</span>}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link href={item.href!} aria-current={isActive(item) ? "page" : undefined} className={itemCls(isActive(item))}>{item.label}</Link>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 xl:flex">
          <Link href={programHref} className="inline-flex items-center gap-2 rounded-full bg-emerald-700 px-3.5 py-1.5 text-sm font-medium text-white">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
            {programLabel}
          </Link>
          <Link href={siteConfig.openPositions.href} className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-accent">
            {siteConfig.openPositions.label} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-fg/10"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="max-h-[80vh] overflow-y-auto border-t border-line bg-bg xl:hidden"
          >
            <ul className="px-6 py-4">
              {siteConfig.nav.map((item) => (
                <li key={item.label} className="border-b border-line py-3">
                  {item.children ? (
                    <>
                      <p className="text-sm text-muted">{item.label}</p>
                      <ul className="mt-2 space-y-1 pl-3">
                        {item.children.map((c) => (
                          <li key={c.href + c.label}><Link href={c.href} className="block py-1.5">{c.label}</Link></li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <Link href={item.href!} className="block">{item.label}</Link>
                  )}
                </li>
              ))}
              <li className="flex flex-wrap gap-3 pt-4">
                <Link href={programHref} className="rounded-full bg-emerald-700 px-4 py-2 text-sm font-medium text-white">{programLabel}</Link>
                <Link href={siteConfig.openPositions.href} className="rounded-full border border-line px-4 py-2 text-sm">{siteConfig.openPositions.label}</Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
