"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { TRANSLATIONS } from "@/data/i18n";
import { Reveal, RevealHeading, TiltCard } from "@/components/motion-effects";
import { ProjectAward } from "@/components/project-award";
import { THEME_STYLES } from "@/components/theme-styles";

export function MaterialsShowcase() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].research;

  return (
    <section
      id="research"
      data-testid="research-section"
      className="py-24 sm:py-32 border-t border-white/[0.08]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <div className="max-w-2xl mb-14">
          {t.eyebrow && (
            <p className="text-xs tracking-[0.14em] uppercase text-zinc-400 mb-3">
              {t.eyebrow}
            </p>
          )}
          <RevealHeading
            text={t.title}
            className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4"
          />
          <Reveal as="p" delay={0.15} className="text-base text-zinc-400 leading-relaxed">
            {t.subtitle}
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:mb-28">
          {t.projects.map((project, idx) => {
            const href = `/${lang}/${project.id}`;
            const theme = THEME_STYLES[project.theme];
            return (
              <Reveal key={project.id} delay={idx * 0.15} className="relative flex h-full flex-col">
                <TiltCard
                  as="article"
                  data-testid={`research-card-${project.code}`}
                  maxTilt={6}
                  className={`rounded-xl border bg-surface p-6 sm:p-8 transition-colors flex flex-col justify-between ${theme.card} ${theme.cardHover}`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs tracking-wider text-zinc-300">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${theme.dot}`}
                        />
                        {project.code}
                      </span>
                      <span className={`text-xs text-right ${theme.text}`}>
                        {project.domain}
                      </span>
                    </div>

                    <h3 className="text-xl font-semibold tracking-tight text-zinc-100 mb-3">
                      <Link
                        href={href}
                        className="hover:text-accent-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                      {project.summary}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-white/[0.08] flex items-end justify-between gap-4">
                    {project.detail?.guidance && (
                      <div className="min-w-0">
                        <div className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
                          {t.labels.guidance}
                        </div>
                        <div className="text-sm font-medium text-zinc-200">
                          {project.detail.guidance}
                        </div>
                      </div>
                    )}

                    <Link
                      href={href}
                      data-testid={`research-detail-link-${project.code}`}
                      className={`inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-md border text-xs font-medium transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${theme.button}`}
                    >
                      <span>{t.detailCta}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </TiltCard>
                {project.award && (
                  <ProjectAward award={project.award} below />
                )}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
