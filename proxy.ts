import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { DEFAULT_LOCALE, SITE_URL, isLocale } from "@/lib/i18n/routing";

// The project's default Vercel address serves the same pages as the real
// domain and had been indexed as a duplicate. Preview deployments use other
// hostnames and are left alone.
const DUPLICATE_HOST = "koreans-next-door.vercel.app";

/**
 * Locale subpaths without a visible /en prefix.
 *
 * Every page lives under app/[locale]/. English URLs (/guide/visa) are
 * rewritten to /en/guide/visa internally; /ko/..., /ja/... pass straight
 * through. A typed /en/... URL redirects to the unprefixed one so English
 * has a single address.
 *
 * Deliberately no Accept-Language, cookie or IP based redirect: crawlers and
 * first-time visitors always get the URL they asked for.
 */
export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (request.headers.get("host") === DUPLICATE_HOST) {
    return NextResponse.redirect(`${SITE_URL}${pathname}${search}`, 308);
  }

  const first = pathname.split("/")[1] ?? "";

  if (first === DEFAULT_LOCALE) {
    // Generated image routes keep their internal /en/... address.
    if (/\/(opengraph-image|twitter-image)/.test(pathname)) return NextResponse.next();
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(DEFAULT_LOCALE.length + 1) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (isLocale(first)) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LOCALE}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    // Everything except Next internals, API routes, root metadata routes and
    // files with an extension (robots.txt, sitemap.xml, images, llms.txt).
    "/((?!_next/|_vercel/|api/|icon|apple-icon|favicon|.*\\.[^/]+$).*)",
  ],
};
