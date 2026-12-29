import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/data/seo";

/**
 * Prerendered 404 that proxy.ts serves for every unknown address, so even the
 * first request gets a real 404 status. The UI is in ../not-found.tsx.
 */
export async function generateMetadata({
  params,
}: PageProps<"/[lang]/404">): Promise<Metadata> {
  const { lang } = await params;
  return {
    title:
      isLocale(lang) && lang === "tr" ? "Sayfa Bulunamadı" : "Page Not Found",
    robots: { index: false },
    alternates: { canonical: null, languages: {} },
  };
}

export default function NotFoundPage() {
  notFound();
}
