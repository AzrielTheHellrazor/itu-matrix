"use client";

import React, { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { MatrixWordmark } from "@/components/matrix-wordmark";
import { useIntroSequence } from "@/components/intro-splash";
import { useSitePreferences } from "@/components/site-preferences";
import { TRANSLATIONS } from "@/data/i18n";
import { LATTICE_SPECS, getLatticeSpec } from "@/data/materials-data";
import type { StageModelType } from "@/components/crystal-lattice-model";

const CrystalLatticeViewport = dynamic(
  () => import("@/components/crystal-lattice-viewport"),
  {
    ssr: false,
    loading: () => (
      <div
        data-testid="lattice-ssr-placeholder"
        className="w-full h-full flex flex-col items-center justify-center p-8"
      >
        <div className="h-6 w-6 rounded-full border border-white/15 border-t-accent-cyan animate-spin mb-3" />
        <span className="text-xs tracking-widest uppercase text-zinc-400">
          Loading 3D Stage
        </span>
      </div>
    ),
  }
);

const STAGE_MODES: StageModelType[] = [
  "FCC",
  "BCC",
  "HCP",
  "SC",
];
const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const WIDE_QUERY = "(min-width: 1024px)";

/** The 3D lattice loads only where there is room for it, so phones skip it. */
function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function Hero() {
  const isWide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE_QUERY).matches,
    () => false
  );
  const [activeLattice, setActiveLattice] = useState<StageModelType>("FCC");
  const { isRevealed } = useIntroSequence();
  const prefersReducedMotion = useReducedMotion();
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].hero;
  const shouldRevealHero = isRevealed || Boolean(prefersReducedMotion);

  const currentSpec = getLatticeSpec(activeLattice);

  const rise = (delay: number) => ({
    initial: prefersReducedMotion ? (false as const) : { opacity: 0, y: 24 },
    animate: shouldRevealHero ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    transition: prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.7, delay, ease: EDITORIAL_EASE },
  });

  return (
    <section
      id="overview"
      data-testid="hero-section"
      className="relative overflow-hidden lg:min-h-[calc(100svh-66px)] flex flex-col"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full flex-1 flex flex-col">
        <div className="relative flex-1 flex items-center pt-12 pb-10 lg:py-3">
          {/* Who we are */}
          <div className="relative z-10 w-full lg:max-w-[60%] lg:pointer-events-none">
            <motion.p
              {...rise(0.05)}
              className="text-lg sm:text-xl font-medium text-zinc-300 mb-1"
            >
              {t.eyebrow}
            </motion.p>

            {/* The drawn letters stay outside the heading so that search engines read clean text. */}
            <h1 className="sr-only">{`${t.brand} — ${t.teamName}`}</h1>
            <div aria-hidden="true" className="mb-5 lg:mb-3 text-zinc-100">
              <span
                className="block overflow-y-clip whitespace-nowrap pt-[0.25em] -mt-[0.13em] text-[clamp(2.75rem,14vw,7rem)] lg:text-[clamp(4.5rem,min(8.2vw,17svh),6.9rem)] font-extrabold leading-[1.02] tracking-[-0.055em]"
              >
                <MatrixWordmark
                  dotted={lang === "tr"}
                  revealed={shouldRevealHero}
                  animated={!prefersReducedMotion}
                  delay={0.1}
                />
              </span>
              <motion.span
                {...rise(0.5)}
                className="mt-3 lg:mt-2 block max-w-xl sm:max-w-none sm:whitespace-nowrap text-xl sm:text-[min(3.04vw,1.5rem)] lg:text-[clamp(0.98rem,min(1.78vw,3.69svh),1.5rem)] font-semibold leading-tight tracking-[-0.027em] text-balance text-zinc-100"
              >
                {t.teamName}
              </motion.span>
            </div>

            <motion.p
              {...rise(0.6)}
              data-testid="hero-identity"
              className="mt-6 lg:mt-[clamp(1rem,3.6svh,2rem)] mb-7 lg:mb-[clamp(1rem,3.6svh,2rem)] max-w-xl text-lg lg:text-[1.2rem] font-medium leading-relaxed lg:leading-normal text-pretty text-zinc-100"
            >
              {t.identity}
            </motion.p>

            <motion.div
              {...rise(0.7)}
              className="pointer-events-auto flex flex-wrap items-center gap-3"
            >
              <a
                href="#research"
                data-testid="hero-cta-research"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-zinc-100 text-[#0B0B0E] text-sm font-medium hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              >
                {t.ctaResearch}
              </a>
              <a
                href="#team"
                data-testid="hero-cta-team"
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md border border-white/[0.12] bg-surface text-sm font-medium text-zinc-200 hover:border-white/[0.24] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              >
                {t.ctaTeam}
              </a>
            </motion.div>
          </div>

          {/* Frosted glass behind the lattice. Kept outside the stage: backdrop blur
              does not work inside a parent that is still fading in. */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: shouldRevealHero ? 1 : 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 1.2, delay: prefersReducedMotion ? 0 : 0.2 }}
            className="hidden lg:block pointer-events-none absolute -inset-y-3 -right-14 w-[50%] backdrop-blur-[7px] [mask-image:radial-gradient(closest-side,#000_62%,transparent)]"
          />

          {/* Unframed 3D crystal lattice beside the text on wide screens */}
          <motion.div
            data-testid="crystal-lattice-stage"
            data-lattice-type={activeLattice}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
            animate={
              shouldRevealHero ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
            }
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 1.2, delay: 0.2, ease: EDITORIAL_EASE }
            }
            className="hidden lg:block absolute inset-y-0 -right-14 w-[50%]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_srgb,var(--accent-purple)_38%,transparent),transparent_62%)]"
            />
            {isWide && (
              <div className="absolute inset-x-0 top-0 bottom-16">
                <CrystalLatticeViewport
                  latticeType={activeLattice}
                  accentHex={currentSpec.accentHex}
                />
              </div>
            )}
            <div className="absolute bottom-8 inset-x-0 z-10 flex flex-wrap items-center justify-center gap-2">
                <div
                  role="group"
                  aria-label="3D material structure selector"
                  className="inline-flex items-center p-1 rounded-md border border-white/[0.1] bg-[#0B0B0E]/85 backdrop-blur-md"
                >
                  {STAGE_MODES.map((mode) => {
                    const isSelected = activeLattice === mode;
                    const specExists = LATTICE_SPECS.some((s) => s.id === mode);
                    if (!specExists) return null;
                    return (
                      <button
                        key={mode}
                        type="button"
                        data-testid={`lattice-btn-${mode}`}
                        aria-pressed={isSelected}
                        onClick={() => setActiveLattice(mode)}
                        className={`relative min-h-[28px] min-w-[40px] px-2 py-1 rounded text-xs font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan ${
                          isSelected
                            ? "text-zinc-100"
                            : "text-zinc-400 hover:text-zinc-200"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="lattice-pill"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="pointer-events-none absolute inset-0 rounded bg-white/[0.1] border border-white/[0.16]"
                          />
                        )}
                        <span className="relative z-10">{t.latticeLabels[mode] ?? mode}</span>
                      </button>
                    );
                  })}
                </div>
            </div>
          </motion.div>
        </div>

        {/* Mission and vision, visible without scrolling on desktop; the padding shrinks on
            short windows so that it still fits. */}
        <motion.div
          {...rise(0.85)}
          className="relative z-10 before:absolute before:inset-y-0 before:-inset-x-[50vw] before:-z-10 before:bg-[color-mix(in_srgb,var(--bg-canvas)_90%,transparent)] grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-x-12 gap-y-8 border-t border-white/[0.24] py-7 lg:py-[clamp(0.75rem,calc(50svh_-_301px),1.5rem)]"
        >
          {[
            { id: "mission", label: t.missionLabel, text: t.mission },
            { id: "vision", label: t.visionLabel, text: t.vision },
          ].map((block) => (
            <div key={block.id} data-testid={`hero-${block.id}`}>
              <h2 className="text-2xl lg:text-[1.4rem] font-extrabold leading-tight tracking-[-0.02em] text-zinc-100 mb-2 lg:mb-1.5">
                {block.label}
              </h2>
              <p className="text-base lg:text-[0.95rem] font-medium text-zinc-100 leading-relaxed lg:leading-[1.45]">
                {block.text}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
