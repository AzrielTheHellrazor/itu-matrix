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
      "sert karbon anot",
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
      "hard carbon anode",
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
        "Geri dönüştürülmüş PET'i PP içinde takviye fazına dönüştüren, 4. EELISA Bilimsel Öğrenci Yarışması'nda Special Award kazanan proje.",
    },
    "ti64-ebm": {
      title: "Ti-6Al-4V'de Isıl İşlem ve Kumlama",
      description:
        "Elektron ışınıyla ergitme (EBM) ile üretilen Ti-6Al-4V parçaların yüzey pürüzlülüğünün havacılık uygulamaları için azaltılması.",
    },
    "apricot-hard-carbon": {
      title: "Kayısı Çekirdeğinden Sert Karbon Anot",
      description:
        "Kayısı çekirdeği kabuğundan sodyum iyon pilleri için azot ve fosfor katkılı sert karbon anot geliştirilmesi.",
    },
  },
  en: {
    "eelisa-rpet-pp": {
      title: "Nanoclay-Reinforced rPET/PP Composites",
      description:
        "Turning recycled PET into a reinforcing phase inside PP: winner of the Special Award at the 4th EELISA Scientific Student Competition.",
    },
    "ti64-ebm": {
      title: "Heat Treatment and Blasting of Ti-6Al-4V",
      description:
        "Reducing the surface roughness of Ti-6Al-4V parts produced by Electron Beam Melting (EBM) for aerospace applications.",
    },
    "apricot-hard-carbon": {
      title: "Hard Carbon Anodes from Apricot Shells",
      description:
        "Developing nitrogen- and phosphorus-doped hard carbon anodes for sodium-ion batteries from apricot kernel shells.",
    },
  },
};

export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
} as const;
