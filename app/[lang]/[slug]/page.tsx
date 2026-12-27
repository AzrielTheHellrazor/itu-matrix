import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_SLUGS, getProjectBySlug } from "@/data/i18n";
import type { Lang } from "@/components/site-preferences";
import type { SiteProject } from "@/data/materials-data";
import {
  LOCALES,
  OG_IMAGE,
  PROJECT_SEO,
  SEO_COPY,
  SITE_URL,
  isLocale,
  languageAlternates,
  localePath,
} from "@/data/seo";
import { ProjectDetailView } from "@/components/project-detail-view";

export function generateStaticParams() {
  return LOCALES.flatMap((lang) =>
    PROJECT_SLUGS.map((slug) => ({ lang, slug }))
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const project = getProjectBySlug(lang, slug);

  if (!project) {
    return {
      title: lang === "tr" ? "Proje Bulunamadı" : "Project Not Found",
      robots: { index: false },
    };
  }

  const seo = PROJECT_SEO[lang][slug];
  const title = seo?.title ?? project.title;
  const description = seo?.description ?? project.summary;
  const { siteName } = SEO_COPY[lang];
  const socialTitle = `${title} | ${siteName}`;
  const image = project.detail?.figures?.[0]?.src;

  return {
    title,
    description,
    alternates: {
      canonical: localePath(lang, slug),
      languages: languageAlternates(slug),
    },
    openGraph: {
      title: socialTitle,
      description,
      type: "article",
      url: localePath(lang, slug),
      locale: SEO_COPY[lang].ogLocale,
      siteName,
      images: [
        image
          ? { url: image, alt: `${project.code} — ${project.title}` }
          : { ...OG_IMAGE, alt: `${project.code} — ${project.title}` },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [image ?? OG_IMAGE.url],
    },
  };
}

function projectJsonLd(lang: Lang, slug: string, project: SiteProject) {
  const home = `${SITE_URL}${localePath(lang)}`;
  const url = `${SITE_URL}${localePath(lang, slug)}`;
  const figures = project.detail?.figures ?? [];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ResearchProject",
        "@id": `${url}#project`,
        name: project.detail?.title ?? project.title,
        alternateName: project.title,
        description: project.summary,
        url,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
        ...(figures.length > 0 && {
          image: figures.map((figure) => `${SITE_URL}${figure.src}`),
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: SEO_COPY[lang].siteName,
            item: home,
          },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
    ],
  };
}

async function ProjectContent({
  params,
}: {
  params: PageProps<"/[lang]/[slug]">["params"];
}) {
  const { lang, slug } = await params;

  const project = isLocale(lang) ? getProjectBySlug(lang, slug) : undefined;
  if (!isLocale(lang) || !project) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd(lang, slug, project)).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />
      <ProjectDetailView slug={slug} />
    </>
  );
}

function ProjectFallback() {
  return <div aria-busy="true" className="min-h-screen" />;
}

export default function ProjectPage({ params }: PageProps<"/[lang]/[slug]">) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
