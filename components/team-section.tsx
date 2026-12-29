"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { Reveal, RevealHeading } from "@/components/motion-effects";
import { DEPARTMENTS, EVERYONE, departmentStyle } from "@/components/departments";
import { WhiteRabbit } from "@/components/white-rabbit";
import { TRANSLATIONS } from "@/data/i18n";
import {
  JOIN_FORM_URL,
  TEAM_ROSTER,
  type Department,
} from "@/data/materials-data";

export function TeamSection() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].team;
  const [selected, setSelected] = useState<Department | null>(null);

  const groups = [
    { id: "board", label: t.boardLabel, people: TEAM_ROSTER.board },
    { id: "audit", label: t.auditLabel, people: TEAM_ROSTER.audit },
    { id: "members", label: t.membersLabel, people: TEAM_ROSTER.members },
  ];

  return (
    <section
      id="team"
      data-testid="team-section"
      className="py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-3">
              {t.eyebrow}
            </p>
            <RevealHeading
              text={t.title}
              className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4"
            />
            <Reveal as="p" delay={0.15} className="text-base text-zinc-400 leading-relaxed">
              {t.subtitle}
            </Reveal>
          </div>
          <Reveal delay={0.2} className="rounded-lg border border-white/[0.08] bg-surface px-4 py-3 shrink-0">
            <div className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
              {t.advisorLabel}
            </div>
            <div className="text-sm font-semibold text-zinc-100">
              {TEAM_ROSTER.advisor}
            </div>
          </Reveal>
        </div>

        {/* Color key; choosing a department dims everyone else */}
        <div
          role="group"
          aria-label={t.departmentsLabel}
          data-testid="team-departments"
          className="mb-12 flex flex-wrap gap-2"
        >
          {[null, ...DEPARTMENTS].map((department) => {
            const isSelected = selected === department;
            const count = department
              ? EVERYONE.filter((p) => p.department === department).length
              : EVERYONE.length;
            return (
              <button
                key={department ?? "all"}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelected(isSelected ? null : department)}
                style={departmentStyle(department ?? undefined)}
                className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-md border px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                  isSelected
                    ? "border-(--dept) bg-[color-mix(in_srgb,var(--dept)_16%,var(--bg-surface))] text-zinc-100"
                    : "border-white/[0.1] bg-surface text-zinc-300 hover:border-(--dept)"
                }`}
              >
                {department && (
                  <span aria-hidden="true" className="h-2.5 w-2.5 rounded-[3px] bg-(--dept)" />
                )}
                <span>{department ? t.departments[department] : t.allDepartments}</span>
                <span className="tabular-nums text-zinc-400">{count}</span>
              </button>
            );
          })}
        </div>

        <div className="-mx-4 space-y-14 rounded-xl bg-[color-mix(in_srgb,var(--bg-canvas)_72%,transparent)] px-4 py-6 sm:-mx-6 sm:px-6">
          {groups.map((group) => (
            <div key={group.id} className="lg:grid lg:grid-cols-[180px_1fr] lg:gap-8">
              <h3 className="mb-3 text-lg font-semibold text-zinc-100 lg:sticky lg:top-24 lg:mb-0 lg:self-start lg:pt-3">
                {group.label}
              </h3>
              <ul
                data-testid={`team-${group.id}`}
                className={
                  group.id === "members"
                    ? "border-t border-white/[0.12] xl:grid xl:grid-cols-2 xl:gap-x-10"
                    : "border-t border-white/[0.12]"
                }
              >
                {group.people.map((person) => {
                  const dimmed = selected !== null && person.department !== selected;
                  return (
                    <li
                      key={person.name}
                      style={departmentStyle(person.department)}
                      className={`border-b border-white/[0.12] transition-opacity duration-300 ${
                        dimmed ? "opacity-20" : ""
                      }`}
                    >
                      <Reveal>
                        <div className="group relative flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 -mx-4 origin-left scale-x-0 rounded-md bg-[linear-gradient(90deg,color-mix(in_srgb,var(--dept)_30%,transparent),transparent)] transition-transform duration-300 group-hover:scale-x-100"
                          />
                          <span className={`relative font-semibold leading-tight tracking-[-0.03em] text-zinc-100 transition-transform duration-300 group-hover:translate-x-2 ${
                              person.role ? "text-2xl lg:text-[2rem]" : "text-xl"
                            }`}>
                            {person.name}
                          </span>
                          <span className="relative flex shrink-0 flex-col text-sm leading-snug sm:items-end sm:whitespace-nowrap sm:text-right">
                            {person.role && (
                              <span className="font-bold text-zinc-100">{t.roles[person.role]}</span>
                            )}
                            {person.department && (
                              <span className="text-(--dept)">
                                {t.departments[person.department]}
                              </span>
                            )}
                          </span>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
                {group.id === "members" && (
                  <li
                    // With an even member count the row below is empty, so take all of it.
                    className={`pt-3 xl:py-1.5 ${
                      group.people.length % 2 === 0 ? "xl:col-span-2 xl:pt-4" : ""
                    }`}
                  >
                    <Reveal className="h-full">
                      <a
                        href={JOIN_FORM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-testid="team-join-row"
                        className="join-glow group relative flex h-full min-h-[64px] flex-wrap items-center gap-x-4 gap-y-1 rounded-lg bg-[linear-gradient(100deg,var(--accent-purple),#A855F7_55%,var(--accent-purple))] px-4 py-3 sm:flex-nowrap sm:py-2 sm:pr-2 text-white transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                      >
                        <span className="relative w-full text-xl font-bold leading-tight tracking-[-0.03em] sm:w-auto">
                          {t.joinTitle}
                        </span>
                        <WhiteRabbit className="mt-5 min-w-0 flex-1 sm:mt-0" />
                        <span className="relative inline-flex min-h-[40px] shrink-0 items-center gap-1 rounded-md bg-white px-3.5 text-sm font-bold text-[#5B21B6]">
                          {t.joinCta}
                          <ArrowUpRight
                            aria-hidden="true"
                            className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          />
                        </span>
                      </a>
                    </Reveal>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
