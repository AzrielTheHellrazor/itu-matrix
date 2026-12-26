"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { TRANSLATIONS, getProjectBySlug } from "@/data/i18n";
import type { ResearchProject } from "@/data/materials-data";

const ACCENT_DOT: Record<ResearchProject["accent"], string> = {
  cyan: "bg-accent-cyan",
  violet: "bg-accent-purple",
  amber: "bg-accent-amber",
};

const REVEAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProjectDetailView({ slug }: { slug: string }) {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].research;
  const project = getProjectBySlug(lang, slug);

  if (!project) {
    return null;
  }

  const detail = project.detail;
  const otherProjects = t.projects.filter((p) => p.id !== project.id);

  return (
    <article
      data-testid={`project-page-${project.id}`}
      className="py-16 sm:py-24"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-8 w-full">
        {/* Back link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.36, ease: REVEAL_EASE }}
          className="mb-10"
        >
          <Link
            href="/#research"
            data-testid="project-back-link"
            className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 hover:text-zinc-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.labels.backToResearch}</span>
          </Link>
        </motion.div>

        {/* Project header */}
        <motion.header
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.44, delay: 0.04, ease: REVEAL_EASE }}
          className="mb-10"
        >
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-zinc-200 px-2.5 py-1 rounded-md border border-white/[0.1] bg-surface">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT[project.accent]}`}
              />
              {project.code}
            </span>
            <span className="font-mono text-xs text-zinc-400">
              {project.domain}
            </span>
            {detail?.badge && (
              <span className="font-mono text-xs text-accent-cyan">
                {detail.badge}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 leading-tight mb-5">
            {detail?.title ?? project.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-400 leading-relaxed max-w-3xl">
            {project.summary}
          </p>
        </motion.header>

        {/* Detailed narrative blocks */}
        {detail && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.12, ease: REVEAL_EASE }}
            className="space-y-6 mb-14"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="rounded-xl border border-white/[0.08] bg-surface p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-3">
                  {t.labels.problem}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {detail.problem}
                </p>
              </section>

              <section className="rounded-xl border border-white/[0.08] bg-surface p-6">
                <h2 className="font-mono text-xs uppercase tracking-wider text-accent-amber mb-3">
                  {t.labels.result}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {detail.result}
                </p>
              </section>
            </div>

            {/* Laboratory figures gallery */}
            {detail.figures && detail.figures.length > 0 && (
              <section className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-zinc-400 mb-5">
                  {t.labels.figures}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {detail.figures.map((fig) => (
                    <figure
                      key={fig.src}
                      className="rounded-lg border border-white/[0.08] bg-canvas overflow-hidden flex flex-col"
                    >
                      <div
                        className={`relative w-full aspect-[4/3] ${
                          fig.kind === "plot" ? "bg-white p-2" : "bg-black"
                        }`}
                      >
                        <Image
                          src={fig.src}
                          alt={fig.caption}
                          fill
                          unoptimized
                          className="object-contain"
                        />
                      </div>
                      <figcaption className="p-3.5 text-xs text-zinc-400 leading-relaxed border-t border-white/[0.08]">
                        {fig.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Team & Advisor */}
            {(detail.team || detail.guidance) && (
              <section className="rounded-xl border border-white/[0.08] bg-surface p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {detail.team && (
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      {t.labels.team}
                    </h2>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {detail.team}
                    </p>
                  </div>
                )}
                {detail.guidance && (
                  <div>
                    <h2 className="font-mono text-xs uppercase tracking-wider text-zinc-400 mb-2">
                      {t.labels.guidance}
                    </h2>
                    <p className="text-sm text-zinc-200 leading-relaxed">
                      {detail.guidance}
                    </p>
                  </div>
                )}
              </section>
            )}
          </motion.div>
        )}

        {/* Other projects */}
        {otherProjects.length > 0 && (
          <section className="pt-12 border-t border-white/[0.08]">
            <h2 className="font-mono text-xs tracking-[0.14em] uppercase text-zinc-400 mb-5">
              {t.labels.otherProjects}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherProjects.map((other) => (
                <Link
                  key={other.id}
                  href={`/${other.id}`}
                  className="group rounded-xl border border-white/[0.08] bg-surface p-5 hover:border-white/[0.18] transition-colors flex flex-col justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="inline-flex items-center gap-2 font-mono text-xs text-zinc-300">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${ACCENT_DOT[other.accent]}`}
                        />
                        {other.code}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-accent-cyan transition-colors" />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100 group-hover:text-white transition-colors">
                      {other.title}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-400">
                    {other.domain}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
