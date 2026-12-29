import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { PROJECT_SLUGS } from "@/data/i18n";

const LOCALES = ["tr", "en"] as const;
const DEFAULT_LOCALE = "tr";

/** Picks /en only when the browser clearly prefers English over Turkish. */
function preferredLocale(request: NextRequest): string {
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((entry) => (LOCALES as readonly string[]).includes(entry.lang))
    .sort((a, b) => b.q - a.q);
  return ranked[0]?.lang ?? DEFAULT_LOCALE;
}

/**
 * Every page lives under /tr or /en. Requests without a language prefix
 * (e.g. "/" or an old "/ti64-ebm" link) are redirected to the visitor's
 * language so both languages stay crawlable at stable URLs. That redirect is
 * temporary (307) because its target depends on the browser's language.
 *
 * Unknown pages are served the prerendered /[lang]/404 page: on a dynamic
 * route the 200 status is already sent by the time notFound() runs.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = LOCALES.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`)
  );
  if (hasLocale) {
    const [lang, slug, ...rest] = pathname.split("/").filter(Boolean);
    const exists = !slug || (rest.length === 0 && PROJECT_SLUGS.includes(slug));
    if (exists) return;

    const url = request.nextUrl.clone();
    url.pathname = `/${lang}/404`;
    return NextResponse.rewrite(url, { status: 404 });
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${preferredLocale(request)}${pathname === "/" ? "" : pathname}`;
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!_next|api|robots.txt|sitemap.xml|.*\\..*).*)"],
};
