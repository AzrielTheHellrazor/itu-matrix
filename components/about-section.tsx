"use client";

import React from "react";
import { motion } from "framer-motion";
import { useSitePreferences } from "@/components/site-preferences";
import { TRANSLATIONS } from "@/data/i18n";

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const AREA_DOT: Record<string, string> = {
  aerospace: "bg-accent-purple",
  energy: "bg-accent-amber",
  sustainable: "bg-accent-cyan",
  multifunctional: "bg-zinc-300",
};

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
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: REVEAL_EASE }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-3">
              {t.eyebrow}
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4">
              {t.title}
            </h2>
            <p className="text-base text-zinc-400 leading-relaxed">
              {t.intro}
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, delay: 0.08, ease: REVEAL_EASE }}
            className="lg:col-span-5 grid grid-cols-2 gap-px self-end rounded-xl border border-white/[0.08] bg-white/[0.08] overflow-hidden"
          >
            {t.facts.map((fact) => (
              <div key={fact.label} className="bg-surface px-4 py-4">
                <dt className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 mb-1">
                  {fact.label}
                </dt>
                <dd className="text-sm font-medium text-zinc-100">
                  {fact.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
          {[
            { label: t.missionLabel, text: t.mission, accent: "text-accent-cyan" },
            { label: t.visionLabel, text: t.vision, accent: "text-accent-amber" },
          ].map((block, idx) => (
            <motion.article
              key={block.label}
              data-testid={`about-${idx === 0 ? "mission" : "vision"}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: idx * 0.06, ease: REVEAL_EASE }}
              className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8"
            >
              <h3
                className={`font-mono text-xs uppercase tracking-wider mb-3 ${block.accent}`}
              >
                {block.label}
              </h3>
              <p className="text-base text-zinc-300 leading-relaxed">
                {block.text}
              </p>
            </motion.article>
          ))}
        </div>

        <div>
          <h3 className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-4">
            {t.areasLabel}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.areas.map((area, idx) => (
              <motion.div
                key={area.id}
                data-testid={`focus-area-${area.id}`}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.44, delay: idx * 0.05, ease: REVEAL_EASE }}
                className="rounded-lg border border-white/[0.08] bg-surface px-4 py-4"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${AREA_DOT[area.id] ?? "bg-accent-cyan"}`}
                  />
                  <span className="text-sm font-medium text-zinc-100">
                    {area.name}
                  </span>
                </div>
                <div className="text-xs text-zinc-400 leading-relaxed">
                  {area.scope}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
