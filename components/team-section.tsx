"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useSitePreferences } from "@/components/site-preferences";
import { TRANSLATIONS } from "@/data/i18n";
import {
  TEAM_ROSTER,
  type TeamMember,
  type TeamRole,
} from "@/data/materials-data";

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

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
  const prefersReducedMotion = useReducedMotion();
  return (
    <div
      data-testid={testId}
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
    >
      {people.map((person, idx) => (
        <motion.div
          key={`${person.role}-${person.name}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.4, delay: idx * 0.035, ease: REVEAL_EASE }}
          className={`rounded-lg border bg-surface px-4 py-3.5 ${
            LEAD_ROLES.has(person.role)
              ? "border-accent-cyan/40"
              : "border-white/[0.08]"
          }`}
        >
          <div className="text-sm font-semibold text-zinc-100">
            {person.name}
          </div>
          <div className="font-mono text-[11px] text-zinc-400 mt-1 leading-snug">
            {roles[person.role]}
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export function TeamSection() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].team;
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      data-testid="team-section"
      className="py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.52, ease: REVEAL_EASE }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4">
              {t.title}
            </h2>
            <p className="text-base text-zinc-400 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
          <div className="rounded-lg border border-white/[0.08] bg-surface px-4 py-3 shrink-0">
            <div className="font-mono text-[11px] uppercase tracking-wider text-accent-cyan mb-1">
              {t.advisorLabel}
            </div>
            <div className="text-sm font-semibold text-zinc-100">
              {TEAM_ROSTER.advisor}
            </div>
          </div>
        </motion.div>

        <div className="space-y-12">
          <div>
            <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
              {t.boardLabel}
            </h3>
            <RosterGrid
              people={TEAM_ROSTER.board}
              roles={t.roles}
              testId="team-board"
            />
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
              {t.auditLabel}
            </h3>
            <RosterGrid
              people={TEAM_ROSTER.audit}
              roles={t.roles}
              testId="team-audit"
            />
          </div>

          <div>
            <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
              {t.membersLabel}
            </h3>
            <ul data-testid="team-members" className="flex flex-wrap gap-2">
              {TEAM_ROSTER.members.map((name, idx) => (
                <motion.li
                  key={name}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.32, delay: idx * 0.03, ease: REVEAL_EASE }}
                  className="rounded-md border border-white/[0.08] bg-surface px-3 py-2 text-sm text-zinc-200"
                >
                  {name}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
