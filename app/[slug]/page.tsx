import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECT_SLUGS, getProjectBySlug } from "@/data/i18n";
import { ProjectDetailView } from "@/components/project-detail-view";

export function generateStaticParams() {
  return PROJECT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug("en", slug);

  if (!project) {
    return {
      title: "Project Not Found | ITU MATRIX",
    };
  }

  const title = `${project.title} | ITU MATRIX`;
  const description = project.summary;

  return {
    title,
    description,
    alternates: {
      canonical: `/${slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      siteName: "ITU MATRIX",
      images: [
        {
          url: "/og-image.svg",
          width: 1200,
          height: 630,
          alt: `${project.code} - ${project.title}`,
        },
      ],
    },
  };
}

async function ProjectContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  if (!PROJECT_SLUGS.includes(slug)) {
    notFound();
  }

  return <ProjectDetailView slug={slug} />;
}

function ProjectFallback() {
  return <div aria-busy="true" className="min-h-screen" />;
}

export default function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<ProjectFallback />}>
      <ProjectContent params={params} />
    </Suspense>
  );
}
