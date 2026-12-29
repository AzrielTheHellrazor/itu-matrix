"use client";

import Link from "next/link";
import { useSitePreferences } from "@/components/site-preferences";

const COPY = {
  tr: {
    title: "Sayfa bulunamadı",
    text: "Aradığınız sayfa taşınmış ya da hiç var olmamış olabilir.",
    home: "Ana sayfaya dön",
  },
  en: {
    title: "Page not found",
    text: "The page you are looking for may have moved or never existed.",
    home: "Back to home",
  },
};

export default function NotFound() {
  const { lang } = useSitePreferences();
  const t = COPY[lang];

  return (
    <section className="flex-1 flex items-center py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 w-full">
        <p className="text-sm font-medium text-zinc-400 mb-3">404</p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-100 mb-4">
          {t.title}
        </h1>
        <p className="text-base text-zinc-400 leading-relaxed mb-8">{t.text}</p>
        <Link
          href={`/${lang}`}
          className="inline-flex items-center min-h-[44px] px-5 rounded-md bg-accent-purple text-white text-sm font-semibold hover:brightness-110 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-purple focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          {t.home}
        </Link>
      </div>
    </section>
  );
}
