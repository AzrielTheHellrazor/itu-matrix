"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { useSitePreferences } from "@/components/site-preferences";
import { Reveal, RevealHeading } from "@/components/motion-effects";
import { SocialLinks } from "@/components/social-links";
import { TRANSLATIONS } from "@/data/i18n";
import { CONTACT_EMAIL } from "@/data/materials-data";

export function ContactSection() {
  const { lang } = useSitePreferences();
  const t = TRANSLATIONS[lang].contact;

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="py-24 sm:py-32 border-t border-white/[0.08] scroll-mt-16 bg-[color-mix(in_srgb,var(--bg-canvas)_70%,transparent)]"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <RevealHeading
            text={t.title}
            className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] text-zinc-100 mb-5"
          />
          <Reveal as="p" delay={0.15} className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-lg mb-8">
            {t.intro}
          </Reveal>
          <Reveal delay={0.25}>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-block break-all text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-zinc-100 underline decoration-accent-purple decoration-2 underline-offset-8 hover:decoration-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple rounded"
            >
              {CONTACT_EMAIL}
            </a>
            <SocialLinks className="mt-8" />
          </Reveal>
        </div>

        {/* Each topic opens an e-mail with its subject already filled in */}
        <ul className="lg:col-span-6 self-center border-t border-white/[0.16]">
          {t.topics.map((topic, idx) => (
            <li key={topic.title} className="border-b border-white/[0.16]">
              <Reveal delay={idx * 0.1}>
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(topic.subject)}`}
                  className="group flex items-start justify-between gap-6 py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple rounded"
                >
                  <span>
                    <span className="block text-xl font-semibold tracking-[-0.02em] text-zinc-100 mb-1.5">
                      {topic.title}
                    </span>
                    <span className="block text-base text-zinc-300 leading-relaxed">
                      {topic.text}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="mt-1 h-5 w-5 shrink-0 text-zinc-300 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
