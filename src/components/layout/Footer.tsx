import Link from "next/link";
import {
  Facebook,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { siteConfig, type NavLink } from "@/config/site";
import type { SiteSettings } from "@/lib/types";
import Logo from "@/components/ui/Logo";

// const social: Record<string, { icon: LucideIcon; label: string }> = {
//   facebook: { icon: Facebook, label: "Facebook" },
//   x: { icon: Twitter, label: "X" },
//   linkedin: { icon: Linkedin, label: "LinkedIn" },
//   instagram: { icon: Instagram, label: "Instagram" },
//   github: { icon: Github, label: "GitHub" },
//   youtube: { icon: Youtube, label: "YouTube" },
// };

function Column({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <h2 className="text-sm font-bold uppercase tracking-wide">{title}</h2>
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href + l.label}>
            <Link
              href={l.href}
              className="text-muted transition-colors hover:text-accent"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer({ settings: s }: { settings: SiteSettings }) {
  const f = siteConfig.footer;
  return (
    <footer className="border-t border-line bg-hero">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 xl:grid-cols-[1.7fr_1fr_1fr_1fr_1.5fr]">
        <div>
          <Logo name={s.name} logoUrl={s.logoUrl} />
          <p className="mt-5 max-w-sm text-sm text-muted">{s.description}</p>
          <Link
            href={s.programHref}
            className="mt-6 inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-700 dark:text-emerald-400"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-current"
            />
            {s.programLabel}
          </Link>
          {/* <ul className="mt-6 flex gap-4">
            {s.socials.filter((x) => social[x.key]).map((x) => {
              const { icon: Icon, label } = social[x.key];
              return (
                <li key={x.key}>
                  <a href={x.href} aria-label={label} className="text-muted transition-colors hover:text-accent"><Icon className="h-4 w-4" /></a>
                </li>
              );
            })}
          </ul> */}
        </div>

        <Column title="Quick Links" links={f.quickLinks} />
        <Column title="Resources" links={f.resources} />
        <Column title="Connect" links={f.connect} />

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wide">Contact</h2>
          <address className="mt-5 space-y-3 text-sm not-italic text-muted">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {s.offices.map((o) => (
                  <span key={o.label} className="mb-2 block">
                    {o.address}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <a href={`mailto:${s.email}`} className="hover:text-accent">
                {s.email}
              </a>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {s.phones.map((p) => (
                  <a
                    key={p.number}
                    href={`tel:${p.number.replace(/\s/g, "")}`}
                    className="block hover:text-accent"
                  >
                    {p.number}
                  </a>
                ))}
              </span>
            </p>
          </address>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-6 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {s.name}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            {f.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
