import type { Metadata } from "next";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { getSettings } from "@/lib/content";
import PageHero from "@/components/ui/PageHero";
import IconTile from "@/components/ui/IconTile";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the lab.",
};

export default async function ContactPage() {
  const contact = await getSettings();
  const callHref = `tel:${(contact.phones[0]?.number ?? "").replace(/\s/g, "")}`;

  return (
    <>
      <PageHero
        pill="Contact Us"
        title="Let's"
        highlight="connect"
        description="Have questions about our research or want to collaborate? We'd love to hear from you."
      />

      <section className="pb-24 pt-4">
        <ul className="mx-auto grid max-w-5xl gap-6 px-6 md:grid-cols-3">
          <li className="rounded-xl border border-line bg-card p-8 text-center">
            <div className="flex justify-center">
              <IconTile icon={MapPin} gradient="from-sky-500 to-blue-500" />
            </div>
            <h2 className="mt-5 font-semibold">
              {contact.offices.length > 1 ? "Our Offices" : "Our Office"}
            </h2>
            <div className="mt-3 space-y-3 text-sm">
              {contact.offices.map((o) => (
                <p key={o.label}>
                  <span className="block font-medium">{o.label}</span>
                  <span className="block text-accent">{o.address}</span>
                </p>
              ))}
            </div>
          </li>
          <li className="rounded-xl border border-line bg-card p-8 text-center">
            <div className="flex justify-center">
              <IconTile icon={Mail} gradient="from-emerald-400 to-green-500" />
            </div>
            <h2 className="mt-5 font-semibold">Email Us</h2>
            <p className="mt-3 text-sm">
              <a
                href={`mailto:${contact.email}`}
                className="text-accent hover:underline"
              >
                {contact.email}
              </a>
            </p>
          </li>
          <li className="rounded-xl border border-line bg-card p-8 text-center">
            <div className="flex justify-center">
              <IconTile icon={Phone} gradient="from-fuchsia-500 to-pink-500" />
            </div>
            <h2 className="mt-5 font-semibold">Call Us</h2>
            <p className="mt-3 space-y-1 text-sm">
              {contact.phones.map((p) => (
                <a
                  key={p.number}
                  href={`tel:${p.number.replace(/\s/g, "")}`}
                  className="block text-accent hover:underline"
                >
                  {p.number} ({p.label})
                </a>
              ))}
            </p>
          </li>
        </ul>

        <div className="mx-auto mt-8 grid max-w-5xl gap-6 px-6 lg:grid-cols-[1.7fr_1fr]">
          <div className="rounded-xl border border-line bg-card p-8">
            <h2 className="text-2xl font-bold">Send Us a Message</h2>
            <p className="mt-2 text-sm text-muted">
              Fill out the form and we'll get back to you as soon as possible.
            </p>
            <ContactForm />
          </div>

          <aside className="flex flex-col rounded-xl border border-line bg-gradient-to-br from-sky-500/15 via-card to-indigo-500/10 p-8">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-bold">Let's Talk</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Whether you're interested in collaboration, research
              opportunities, or just want to learn more about our work, we're
              here to help.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center justify-between rounded-xl bg-btn px-4 py-3 text-sm font-medium text-white"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Us
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={callHref}
                className="flex items-center justify-between rounded-xl border border-line bg-card px-4 py-3 text-sm font-medium transition-colors hover:border-accent"
              >
                <span className="inline-flex items-center gap-3">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {contact.phones[0]?.label ?? ""} Office
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <p className="mt-auto pt-10 text-xs text-muted">
              {contact.responseTime}
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}
