import type { MetadataRoute } from "next";
import { PROJECT_SLUGS } from "@/data/i18n";
import { LOCALES, SITE_URL, localePath } from "@/data/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const paths = ["", ...PROJECT_SLUGS];

  return paths.flatMap((path) =>
    LOCALES.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      lastModified,
      changeFrequency: path ? ("monthly" as const) : ("weekly" as const),
      priority: path ? 0.8 : 1,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${SITE_URL}${localePath(l, path)}`])
        ),
      },
    }))
  );
}
