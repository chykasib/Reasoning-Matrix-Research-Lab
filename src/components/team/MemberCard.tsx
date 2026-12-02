import { Github, Mail } from "lucide-react";
import Avatar from "./Avatar";
import type { Member } from "@/lib/types";

export default function MemberCard({ member }: { member: Member }) {
  return (
    <li className="w-full rounded-xl border border-line bg-card p-5 sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)]">
      <div className="flex items-start gap-4">
        <Avatar name={member.name} photo={member.photoUrl} />
        <div className="min-w-0">
          <h3 className="font-semibold leading-snug">{member.name}</h3>
          <p className="mt-0.5 text-sm text-muted">{member.role}</p>
        </div>
      </div>
      {(member.email || member.github) && (
        <div className="mt-4 space-y-2 text-sm text-muted">
          {member.email && (
            <p className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <a href={`mailto:${member.email}`} className="min-w-0 break-all hover:text-accent">{member.email}</a>
            </p>
          )}
          {member.github && (
            <a href={member.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub profile of ${member.name}`} className="inline-flex hover:text-accent">
              <Github className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </li>
  );
}
