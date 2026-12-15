"use client";

import Image from "next/image";
import { useState } from "react";
import { photoUrl } from "@/constants/site";

export interface TeamMember {
  name: string;
  role: string;
  department: string;
  image: string;
  socials?: {
    linkedin?: string;
    github?: string;
    x?: string;
  };
}

function MemberSocialIcon({ platform }: { platform: "linkedin" | "github" | "x" }) {
  switch (platform) {
    case "linkedin":
      return (
        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "github":
      return (
        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      );
    case "x":
      return (
        <svg aria-hidden="true" className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function TeamMemberCard({
  person,
  index,
}: {
  person: TeamMember;
  index: number;
}) {
  const [isTapped, setIsTapped] = useState(false);

  const socialEntries = [
    person.socials?.linkedin
      ? {
          platform: "linkedin" as const,
          label: `${person.name} on LinkedIn`,
          href: person.socials.linkedin,
        }
      : null,
    person.socials?.github
      ? {
          platform: "github" as const,
          label: `${person.name} on GitHub`,
          href: person.socials.github,
        }
      : null,
    person.socials?.x
      ? {
          platform: "x" as const,
          label: `${person.name} on X`,
          href: person.socials.x,
        }
      : null,
  ].filter(
    (
      item
    ): item is {
      platform: "linkedin" | "github" | "x";
      label: string;
      href: string;
    } => item !== null
  );

  return (
    <article
      className="group relative w-[152px] shrink-0 rounded-[1.15rem] border border-[#e4e8df] bg-white p-2.5 shadow-xs transition duration-300 hover:-translate-y-1 hover:border-[#b7f36b] hover:shadow-md sm:w-[168px]"
      onMouseLeave={() => setIsTapped(false)}
    >
      <div
        className="relative aspect-square cursor-pointer overflow-hidden rounded-[0.9rem] bg-[#e5e8e1]"
        onClick={() => setIsTapped((prev) => !prev)}
      >
        <Image
          alt={`${person.name}, ${person.role}`}
          className="object-cover transition duration-500 group-hover:scale-[1.04]"
          fill
          sizes="(max-width: 640px) 170px, 190px"
          src={photoUrl(person.image, 500)}
        />
        <span className="absolute right-2 top-2 z-10 rounded-full bg-[#15231c]/85 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#b7f36b] backdrop-blur-xs">
          #{String(index + 1).padStart(2, "0")}
        </span>

        {socialEntries.length > 0 && (
          <div
            className={`absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#15231c]/85 via-[#15231c]/35 to-transparent p-3 transition-all duration-300 ${
              isTapped
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100"
            }`}
          >
            <div className="flex items-center gap-2">
              {socialEntries.map((social) => (
                <a
                  aria-label={social.label}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/95 text-[#15231c] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-[#b7f36b]"
                  href={social.href}
                  key={social.platform}
                  onClick={(event) => event.stopPropagation()}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <MemberSocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="mt-3">
        <h4 className="truncate text-sm font-semibold tracking-[-0.02em] text-[#15231c] sm:text-base">
          {person.name}
        </h4>
        <p className="mt-0.5 truncate text-xs text-[#707b73]">{person.role}</p>
      </div>
    </article>
  );
}
