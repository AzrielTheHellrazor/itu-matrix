"use client";

import React from "react";
import { useSitePreferences } from "@/components/site-preferences";
import { Reveal, RevealHeading, TiltCard } from "@/components/motion-effects";
import { THEME_STYLES } from "@/components/theme-styles";
import { TRANSLATIONS } from "@/data/i18n";

export function AboutSection() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].about;

  return (
    <section
      id="about"
      data-testid="about-section"
      className="py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-3">
              {t.eyebrow}
            </p>
            <RevealHeading
              text={t.title}
              className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4"
            />
            <Reveal as="p" delay={0.15} className="text-base text-zinc-400 leading-relaxed">
              {t.intro}
            </Reveal>
          </div>

          <Reveal
            as="dl"
            delay={0.12}
            className="lg:col-span-5 grid grid-cols-2 gap-px self-end rounded-xl border border-white/[0.08] bg-white/[0.08] overflow-hidden"
          >
            {t.facts.map((fact, idx) => (
              <div
                key={fact.label}
                className={`bg-surface px-4 py-4 ${
                  t.facts.length % 2 === 1 && idx === t.facts.length - 1
                    ? "col-span-2"
                    : ""
                }`}
              >
                <dt className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-zinc-100">
                  {fact.value}
                </dd>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {[
            { label: t.missionLabel, text: t.mission, accent: "text-zinc-400" },
            { label: t.visionLabel, text: t.vision, accent: "text-zinc-400" },
          ].map((block, idx) => (
            <Reveal key={block.label} delay={idx * 0.15}>
              <TiltCard
                as="article"
                data-testid={`about-${idx === 0 ? "mission" : "vision"}`}
                maxTilt={4}
                className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8"
              >
              <h3
                className={`text-xs uppercase tracking-wider mb-3 ${block.accent}`}
              >
                {block.label}
              </h3>
              <p className="text-base text-zinc-300 leading-relaxed">
                {block.text}
              </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <div>
          <h3 className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
            {t.areasLabel}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.areas.map((area, idx) => (
              <Reveal key={area.id} delay={idx * 0.1}>
                <TiltCard
                  data-testid={`focus-area-${area.id}`}
                  maxTilt={8}
                  className={`rounded-lg border bg-surface px-4 py-4 ${THEME_STYLES[area.id].card}`}
                >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${THEME_STYLES[area.id].dot}`}
                  />
                  <span className="text-sm font-medium text-zinc-100">
                    {area.name}
                  </span>
                </div>
                <div className="text-xs text-zinc-400 leading-relaxed">
                  {area.scope}
                </div>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
