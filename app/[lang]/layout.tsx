import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { GrapheneBackdrop } from "@/components/graphene-backdrop";
import { MotionProvider } from "@/components/motion-provider";
import { IntroProvider, IntroSplashOverlay } from "@/components/intro-splash";
import { SitePreferencesProvider } from "@/components/site-preferences";
import { Navbar } from "@/components/navbar";
import { MinimalFooter } from "@/components/minimal-footer";
import {
  LOCALES,
  OG_IMAGE,
  SEO_COPY,
  SITE_URL,
  isLocale,
  languageAlternates,
  localePath,
} from "@/data/seo";
import {
  CLUB_INFO,
  CONTACT_EMAIL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "@/data/materials-data";
import "../globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0E",
};

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const seo = SEO_COPY[lang];

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.siteTitle, template: seo.titleTemplate },
    description: seo.description,
    keywords: seo.keywords,
    applicationName: seo.siteName,
    authors: [{ name: seo.siteName }],
    alternates: {
      canonical: localePath(lang),
      languages: languageAlternates(),
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.png", type: "image/png", sizes: "256x256" },
      ],
      apple: "/icon.png",
    },
    openGraph: {
      title: seo.siteTitle,
      description: seo.description,
      type: "website",
      url: localePath(lang),
      locale: seo.ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map(
        (l) => SEO_COPY[l].ogLocale
      ),
      siteName: seo.siteName,
      images: [{ ...OG_IMAGE, alt: seo.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.siteTitle,
      description: seo.description,
      images: [OG_IMAGE.url],
    },
  };
}

function organizationJsonLd(lang: "tr" | "en") {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "ITU MATRIX",
    alternateName: [
      "İTÜ MATRIX",
      "İTÜ Malzeme Araştırma Geliştirme ve İnovatif Çözümler Takımı",
      "ITU Materials R&D and Innovative Solutions Team",
    ],
    url: `${SITE_URL}${localePath(lang)}`,
    logo: `${SITE_URL}/icon.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    description: SEO_COPY[lang].description,
    foundingDate: "2026-02",
    address: {
      "@type": "PostalAddress",
      streetAddress: "İTÜ Ayazağa Yerleşkesi, Kimya-Metalurji Fakültesi",
      addressLocality: "Maslak, Sarıyer",
      addressRegion: "İstanbul",
      addressCountry: "TR",
    },
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "İstanbul Teknik Üniversitesi",
      alternateName: "Istanbul Technical University",
      url: CLUB_INFO.institutionUrl,
    },
    email: CONTACT_EMAIL,
    sameAs: [LINKEDIN_URL, INSTAGRAM_URL],
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  return (
    <html lang={lang} className="dark scroll-smooth overflow-x-hidden">
      <body
        className={`${plusJakarta.variable} ${jetbrainsMono.variable} min-h-screen bg-canvas text-zinc-100 antialiased overflow-x-clip selection:bg-accent-purple selection:text-white`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd(lang)).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
        <GrapheneBackdrop />
        <div className="flex min-h-screen flex-col w-full overflow-x-clip">
          <SitePreferencesProvider lang={lang}>
            <MotionProvider>
              <IntroProvider>
                <IntroSplashOverlay />
                <Navbar />
                <main className="flex-1 w-full flex flex-col">
                  {children}
                </main>
                <MinimalFooter />
              </IntroProvider>
            </MotionProvider>
          </SitePreferencesProvider>
        </div>
      </body>
    </html>
  );
}
