import type { Metadata } from "next";
import { Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import MemberCard from "@/components/team/MemberCard";
import { TEAM_GROUPS } from "@/lib/constants";
import { getList, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Research Team",
  description:
    "The researchers, engineers, collaborators, and alumni of the lab.",
};

export default async function TeamPage() {
  const [team, settings] = await Promise.all([
    getList("members"),
    getSettings(),
  ]);
  const groups = TEAM_GROUPS.map((g) => ({
    group: g,
    members: team.filter((m) => m.group === g),
  })).filter((g) => g.members.length > 0);

  return (
    <>
      <PageHero
        icon={Users}
        pill="Research Team"
        title="Meet the"
        highlight="team"
        description={`Researchers, engineers, collaborators, and alumni who push our ideas from exploration to impact at ${settings.name}.`}
      />
      <div className="pb-24">
        {groups.length === 0 && (
          <p className="text-center text-muted">
            Team members will be listed here soon.
          </p>
        )}
        {groups.map(({ group, members }) => (
          <section key={group} aria-labelledby={`g-${group}`} className="py-10">
            <h2
              id={`g-${group}`}
              className="mx-auto w-fit rounded-full border border-accent/30 bg-accent/10 px-6 py-2 text-lg font-bold text-accent"
            >
              {group}
            </h2>
            <ul className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-center gap-6 px-6">
              {members.map((m) => (
                <MemberCard key={m.id} member={m} />
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
