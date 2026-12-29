import type { Lang } from "@/components/site-preferences";

export const LOCALES: Lang[] = ["tr", "en"];
export const DEFAULT_LOCALE: Lang = "tr";

export function isLocale(value: string): value is Lang {
  return (LOCALES as string[]).includes(value);
}

/**
 * Public site address used for canonical URLs, hreflang, sitemap and share
 * images. Set NEXT_PUBLIC_SITE_URL (e.g. https://itumatrix.com) in production;
 * on Vercel the production domain is picked up automatically as a fallback.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

/** Date of the last content change, for the sitemap. Update it when the texts change. */
export const CONTENT_UPDATED = "2026-12-30";

/** `/tr`, `/en/ti64-ebm`, ... */
export function localePath(lang: Lang, path = ""): string {
  const clean = path.replace(/^\/+/, "");
  return clean ? `/${lang}/${clean}` : `/${lang}`;
}

/** hreflang map for a path shared by both languages. */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    tr: localePath("tr", path),
    en: localePath("en", path),
    "x-default": localePath(DEFAULT_LOCALE, path),
  };
}

export const SEO_COPY: Record<
  Lang,
  {
    siteName: string;
    siteTitle: string;
    titleTemplate: string;
    description: string;
    keywords: string[];
    ogLocale: string;
    ogImageAlt: string;
  }
> = {
  tr: {
    siteName: "İTÜ MATRIX",
    siteTitle: "İTÜ MATRIX | Malzeme Ar-Ge ve İnovatif Çözümler Takımı",
    titleTemplate: "%s | İTÜ MATRIX",
    description:
      "İTÜ MATRIX, İstanbul Teknik Üniversitesi'nde havacılık, enerji ve sürdürülebilir malzemeler üzerine Ar-Ge projeleri yürüten öğrenci takımıdır.",
    keywords: [
      "İTÜ MATRIX",
      "İTÜ malzeme takımı",
      "İTÜ öğrenci araştırma takımı",
      "Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı",
      "İstanbul Teknik Üniversitesi",
      "Kimya-Metalurji Fakültesi",
      "metalurji ve malzeme mühendisliği",
      "sürdürülebilir malzemeler",
      "havacılık malzemeleri",
      "enerji malzemeleri",
      "rPET/PP kompozit",
      "Ti-6Al-4V",
      "hibrit süperkapasitör",
    ],
    ogLocale: "tr_TR",
    ogImageAlt: "İTÜ MATRIX — Malzeme Ar-Ge ve İnovatif Çözümler Takımı",
  },
  en: {
    siteName: "ITU MATRIX",
    siteTitle: "ITU MATRIX | Materials R&D and Innovative Solutions Team",
    titleTemplate: "%s | ITU MATRIX",
    description:
      "ITU MATRIX is a student R&D team at Istanbul Technical University working on aerospace, energy, sustainable and multifunctional materials.",
    keywords: [
      "ITU MATRIX",
      "ITU materials team",
      "Istanbul Technical University student team",
      "Materials R&D and Innovative Solutions Team",
      "Istanbul Technical University",
      "metallurgical and materials engineering",
      "sustainable materials",
      "aerospace materials",
      "energy materials",
      "rPET/PP composite",
      "Ti-6Al-4V",
      "hybrid supercapacitor",
    ],
    ogLocale: "en_US",
    ogImageAlt: "ITU MATRIX — Materials R&D and Innovative Solutions Team",
  },
};

/**
 * Short search titles and descriptions per project (search results cut titles
 * around 60 characters and descriptions around 155). Projects without an entry
 * fall back to their on-page title and summary.
 */
export const PROJECT_SEO: Record<
  Lang,
  Record<string, { title: string; description: string }>
> = {
  tr: {
    "eelisa-rpet-pp": {
      title: "Nanokil Takviyeli rPET/PP Kompozitler",
      description:
        "Otomotivde saf PP'nin yerini almayı hedefleyen, geri dönüştürülmüş PET takviyeli kompozit. 4. EELISA yarışmasında Special Award kazandı.",
    },
    "ti64-ebm": {
      title: "Ti-6Al-4V'de Isıl İşlem ve Kumlama",
      description:
        "Elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçaların yüzey pürüzlülüğünün havacılık uygulamaları için azaltılması.",
    },
    "hybrid-supercapacitor": {
      title: "Sürdürülebilir Hibrit Süperkapasitör",
      description:
        "Batarya ile kapasitörün güçlü yanlarını tek cihazda dengeleyen, sürdürülebilir malzemelerle geliştirilen hibrit süperkapasitör projesi.",
    },
  },
  en: {
    "eelisa-rpet-pp": {
      title: "Nanoclay-Reinforced rPET/PP Composites",
      description:
        "A recycled-PET-reinforced composite aiming to replace neat PP in cars. Special Award winner at the 4th EELISA Scientific Student Competition.",
    },
    "ti64-ebm": {
      title: "Heat Treatment and Blasting of Ti-6Al-4V",
      description:
        "Reducing the surface roughness of Ti-6Al-4V parts produced by Electron Beam Melting (EBM) for aerospace applications.",
    },
    "hybrid-supercapacitor": {
      title: "Sustainable Hybrid Supercapacitor",
      description:
        "A hybrid supercapacitor made from sustainable materials, balancing the strengths of batteries and capacitors in a single device.",
    },
  },
};

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
} as const;
