"use client";

import React from "react";
import { useSitePreferences } from "@/components/site-preferences";
import { Reveal, RevealHeading, TiltCard } from "@/components/motion-effects";
import { TRANSLATIONS } from "@/data/i18n";
import {
  TEAM_ROSTER,
  type TeamMember,
  type TeamRole,
} from "@/data/materials-data";

const LEAD_ROLES = new Set<TeamRole>(["captain", "viceCaptain"]);

function RosterGrid({
  people,
  roles,
  testId,
}: {
  people: TeamMember[];
  roles: Record<TeamRole, string>;
  testId: string;
}) {
  return (
    <div
      data-testid={testId}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      {people.map((person, idx) => (
        // Diagonal wave: each column, then each row, starts slightly later.
        <Reveal
          key={`${person.role}-${person.name}`}
          from="left"
          delay={(idx % 3) * 0.1 + Math.min(Math.floor(idx / 3), 3) * 0.08}
        >
          <TiltCard
            maxTilt={8}
            className={`rounded-lg border bg-surface px-4 py-3.5 ${
              LEAD_ROLES.has(person.role)
                ? "border-accent-cyan/40"
                : "border-white/[0.08]"
            }`}
          >
            <div className="text-sm font-semibold text-zinc-100">
              {person.name}
            </div>
            <div className="text-xs text-zinc-400 mt-1 leading-snug">
              {roles[person.role]}
            </div>
          </TiltCard>
        </Reveal>
      ))}
    </div>
  );
}

export function TeamSection() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].team;

  return (
    <section
      id="team"
      data-testid="team-section"
      className="py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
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

        <div className="space-y-12">
          <div>
            <h3 className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
              {t.boardLabel}
            </h3>
            <RosterGrid
              people={TEAM_ROSTER.board}
              roles={t.roles}
              testId="team-board"
            />
          </div>

          <div>
            <h3 className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
              {t.auditLabel}
            </h3>
            <RosterGrid
              people={TEAM_ROSTER.audit}
              roles={t.roles}
              testId="team-audit"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
