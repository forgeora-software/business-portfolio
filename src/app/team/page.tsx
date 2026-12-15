import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { TeamMemberCard } from "@/components/team-member-card";
import { site } from "@/constants/site";

export const metadata: Metadata = site.metadata.pages.team;

const COACH_THEMES = [
  {
    badge: "Locomotive · 01",
    surface: "border-[#2a3f34] bg-[#15231c] text-white",
    subtitle: "text-[#c4d2c7]",
    pill: "border-white/20 bg-white/10 text-[#b7f36b]",
    divider: "border-white/15",
  },
  {
    badge: "Coach · 02",
    surface: "border-[#cfe0c3] bg-[#eef7e6] text-[#15231c]",
    subtitle: "text-[#53634f]",
    pill: "border-[#c3dfb0] bg-white text-[#3f5633]",
    divider: "border-[#d4e5c8]",
  },
  {
    badge: "Coach · 03",
    surface: "border-[#dfd9c8] bg-[#f4f1e8] text-[#15231c]",
    subtitle: "text-[#686458]",
    pill: "border-[#dcd5c1] bg-white text-[#4f4b3f]",
    divider: "border-[#e3decf]",
  },
  {
    badge: "Coach · 04",
    surface: "border-[#c8dbd5] bg-[#e8f2ef] text-[#15231c]",
    subtitle: "text-[#4e645e]",
    pill: "border-[#bfd6cf] bg-white text-[#2f4b43]",
    divider: "border-[#d2e3dd]",
  },
  {
    badge: "Coach · 05",
    surface: "border-[#c9deb8] bg-[#ddecce] text-[#15231c]",
    subtitle: "text-[#4a5d43]",
    pill: "border-[#b8d4a2] bg-white text-[#354c2d]",
    divider: "border-[#c8ddb7]",
  },
] as const;

function TrackConnector({
  orientation = "horizontal",
  reverse = false,
}: {
  orientation?: "horizontal" | "vertical";
  reverse?: boolean;
}) {
  const isVertical = orientation === "vertical";

  return (
    <div
      aria-hidden="true"
      className={
        isVertical
          ? "flex flex-col items-center justify-center"
          : "flex shrink-0 flex-row items-center justify-center"
      }
    >
      <span
        className={
          isVertical
            ? "chain-line-vertical h-4 w-0.5"
            : "chain-line-horizontal h-0.5 w-3 sm:w-4"
        }
      />
      <span className="chain-node-pulse flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#cbd4c5] bg-white text-[#526648] shadow-xs">
        <svg
          className={`h-3 w-3 ${
            isVertical ? "rotate-90" : reverse ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </span>
      <span
        className={
          isVertical
            ? "chain-line-vertical h-4 w-0.5"
            : "chain-line-horizontal h-0.5 w-3 sm:w-4"
        }
      />
    </div>
  );
}

function SnakeTurnConnector({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`flex items-center ${
        side === "right"
          ? "justify-center lg:justify-end lg:pr-[24%]"
          : "justify-center lg:justify-start lg:pl-[24%]"
      }`}
    >
      <div className="flex flex-col items-center">
        <span className="chain-line-vertical h-4 w-0.5" />
        <span className="chain-node-pulse flex h-7 w-7 items-center justify-center rounded-full border border-[#cbd4c5] bg-white text-[#526648] shadow-xs">
          <svg
            className={`h-3.5 w-3.5 ${side === "left" ? "scale-x-[-1]" : ""}`}
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.2"
            viewBox="0 0 24 24"
          >
            <path d="M9 5h6a4 4 0 0 1 4 4v6" />
            <path d="m15 11 4 4 4-4" />
          </svg>
        </span>
        <span className="chain-line-vertical h-4 w-0.5" />
      </div>
    </div>
  );
}

function chunkIntoRows<T>(items: T[], size: number): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

export default function TeamPage() {
  const { team, teamPage } = site;
  const departments = teamPage.departmentsSection.departments.map((dept, index) => ({
    ...dept,
    index,
    theme: COACH_THEMES[index % COACH_THEMES.length],
    members: team.filter((person) => person.department === dept.name),
  }));

  const snakeRows = chunkIntoRows(departments, 2);

  return (
    <main>
      <section className="bg-[#ddecce]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-[1.15fr_0.85fr] md:items-end md:py-22 lg:px-10">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[#526648]">
              {teamPage.hero.eyebrow}
            </p>
            <h1 className="text-5xl font-medium leading-[0.93] tracking-[-0.075em] sm:text-6xl md:text-8xl">
              {teamPage.hero.headline[0]}
              <br />
              <span className="text-[#668d43]">{teamPage.hero.headline[1]}</span>
            </h1>
          </div>
          <p className="max-w-md text-lg leading-8 text-[#53634f]">
            {teamPage.hero.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 md:py-16 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#758078]">
              {teamPage.departmentsSection.eyebrow}
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {teamPage.departmentsSection.headline}
            </h2>
          </div>
          <span className="w-fit rounded-full border border-[#dce3d8] bg-white px-4 py-2 text-xs font-semibold text-[#526648]">
            {departments.length} coaches · {team.length} builders on track
          </span>
        </div>

        <div className="flex flex-col">
          {snakeRows.map((row, rowIndex) => {
            const isReversed = rowIndex % 2 === 1;

            return (
              <Reveal delay={rowIndex * 70} key={`snake-row-${rowIndex}`}>
                <div
                  className={`flex flex-col items-stretch lg:items-center ${
                    isReversed ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  {row.map((coach, coachIdxInRow) => {
                    const isSingleLastRow = row.length === 1;

                    return (
                      <div
                        className={`flex min-w-0 flex-col items-stretch lg:items-center ${
                          isSingleLastRow
                            ? "lg:w-[calc(50%-1.5rem)] lg:flex-none"
                            : "flex-1"
                        } ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"}`}
                        key={coach.name}
                      >
                        <section
                          aria-label={`${coach.name} coach`}
                          className={`relative min-w-0 flex-1 rounded-[1.5rem] border p-4 shadow-xs sm:p-5 ${coach.theme.surface}`}
                        >
                          <div
                            className={`mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${coach.theme.divider}`}
                          >
                            <div className="min-w-0">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] ${coach.theme.pill}`}
                              >
                                {coach.theme.badge}
                              </span>
                              <h3 className="mt-2 truncate text-xl font-semibold tracking-[-0.04em]">
                                {coach.name}
                              </h3>
                              <p className={`truncate text-xs ${coach.theme.subtitle}`}>
                                {coach.description}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${coach.theme.pill}`}
                            >
                              {coach.members.length}{" "}
                              {coach.members.length === 1 ? "profile" : "profiles"}
                            </span>
                          </div>

                          <div
                            className={`coach-scroll flex flex-nowrap items-center overflow-x-auto pb-2.5 pt-0.5 ${
                              coach.index === 0 ? "coach-scroll-dark" : ""
                            }`}
                          >
                            {coach.members.map((person, memberIndex) => (
                              <div
                                className="flex shrink-0 items-center"
                                key={person.name}
                              >
                                <TeamMemberCard index={memberIndex} person={person} />

                                {memberIndex < coach.members.length - 1 && (
                                  <TrackConnector orientation="horizontal" />
                                )}
                              </div>
                            ))}
                          </div>

                          {/* Subtle train coach wheels motif */}
                          <div
                            aria-hidden="true"
                            className="mt-3 flex items-center justify-between px-4 opacity-50"
                          >
                            <div className="flex gap-2">
                              <span className="h-2.5 w-2.5 rounded-full border-2 border-current" />
                              <span className="h-2.5 w-2.5 rounded-full border-2 border-current" />
                            </div>
                            <span className="mx-3 h-px flex-1 bg-current opacity-25" />
                            <div className="flex gap-2">
                              <span className="h-2.5 w-2.5 rounded-full border-2 border-current" />
                              <span className="h-2.5 w-2.5 rounded-full border-2 border-current" />
                            </div>
                          </div>
                        </section>

                        {coachIdxInRow < row.length - 1 && (
                          <>
                            <div className="flex justify-center lg:hidden">
                              <TrackConnector orientation="vertical" />
                            </div>
                            <div className="hidden lg:flex">
                              <TrackConnector
                                orientation="horizontal"
                                reverse={isReversed}
                              />
                            </div>
                          </>
                        )}
                      </div>
                    );
                  })}

                  {row.length === 1 && (
                    <div className="flex flex-1 flex-col items-stretch lg:flex-row lg:items-center">
                      <div className="flex justify-center lg:hidden">
                        <TrackConnector orientation="vertical" />
                      </div>
                      <div className="hidden lg:flex">
                        <TrackConnector
                          orientation="horizontal"
                          reverse={isReversed}
                        />
                      </div>
                      <Link
                        className="group flex flex-1 flex-col justify-between rounded-[1.5rem] border border-dashed border-[#b8c7b0] bg-white/80 p-6 transition hover:-translate-y-0.5 hover:border-[#15231c] hover:bg-[#eef7e6]"
                        href="/contact"
                      >
                        <div>
                          <span className="inline-flex items-center rounded-full border border-[#dce3d8] bg-[#f8f8f3] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#526648]">
                            Final Stop
                          </span>
                          <h3 className="mt-3 text-xl font-semibold tracking-[-0.04em] text-[#15231c]">
                            {teamPage.approach.headline[0]}{" "}
                            {teamPage.approach.headline[1]}
                          </h3>
                          <p className="mt-2 text-xs leading-6 text-[#66716a]">
                            {teamPage.approach.description}
                          </p>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#15231c] group-hover:text-[#526648]">
                          {teamPage.approach.action} <span aria-hidden="true">↗</span>
                        </span>
                      </Link>
                    </div>
                  )}
                </div>

                {rowIndex < snakeRows.length - 1 && (
                  <SnakeTurnConnector side={isReversed ? "left" : "right"} />
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="bg-[#15231c] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[0.8fr_1.2fr] md:items-center md:py-20 lg:px-10">
          <div>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#b7f36b]">
              {teamPage.approach.eyebrow}
            </p>
            <h2 className="text-4xl font-medium tracking-[-0.065em] sm:text-5xl">
              {teamPage.approach.headline[0]}
              <br />
              {teamPage.approach.headline[1]}
            </h2>
          </div>
          <div>
            <p className="max-w-xl text-lg leading-8 text-[#d1d9d2]">
              {teamPage.approach.description}
            </p>
            <Link
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#b7f36b] hover:text-white"
              href="/contact"
            >
              {teamPage.approach.action} ↗
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
