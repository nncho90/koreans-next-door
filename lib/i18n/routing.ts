import type { Locale } from "./types";

/**
 * Locale routing for subpath URLs.
 *
 * English lives at the root (/guide/visa). Every other locale gets a prefix
 * (/ko/guide/visa). Internally every page sits under app/[locale]/, and
 * proxy.ts rewrites unprefixed URLs to /en/... so the public English URLs
 * never change.
 *
 * Safe to import from server and client code: no React, no dictionaries.
 */

export const SITE_URL = "https://koreansnextdoor.com";
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALES: readonly Locale[] = ["en", "ko", "ja", "zh-CN", "zh-TW", "pt", "es"];
/** Locales that carry a URL prefix (all but English). */
export const PREFIXED_LOCALES: readonly Locale[] = LOCALES.filter((l) => l !== DEFAULT_LOCALE);

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Value for <html lang> and JSON-LD inLanguage. */
export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  ko: "ko",
  ja: "ja",
  "zh-CN": "zh-Hans",
  "zh-TW": "zh-Hant",
  pt: "pt",
  es: "es",
};

/** Value for og:locale. */
export const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  ko: "ko_KR",
  ja: "ja_JP",
  "zh-CN": "zh_CN",
  "zh-TW": "zh_TW",
  pt: "pt_BR",
  es: "es_ES",
};

/** hreflang attribute value (same as the URL prefix; BCP 47 with region for Chinese). */
export const HREFLANG: Record<Locale, string> = {
  en: "en",
  ko: "ko",
  ja: "ja",
  "zh-CN": "zh-CN",
  "zh-TW": "zh-TW",
  pt: "pt",
  es: "es",
};

/**
 * Which locales each page is indexed in. A path missing from this table is
 * English only, so a new article is safe by default: add it here with ["en"]
 * (or leave it out) and add locales once its translations ship.
 * hreflang, canonical and the sitemap read this table, so a page never
 * points at a translation that does not exist.
 *
 * A locale is listed only when most of the page is actually translated
 * (measured on the server-rendered HTML, Nov 2026). Body copy for several
 * guides exists only in English and Korean, and the guide FAQs are English
 * everywhere.
 */
const ALL = LOCALES;
const EN_ONLY: readonly Locale[] = ["en"];
const EN_KO: readonly Locale[] = ["en", "ko"];

export const ROUTE_LOCALES: Record<string, readonly Locale[]> = {
  "/": ALL,
  // About copy is written in English only (server-rendered, not in the dictionaries).
  "/about": EN_ONLY,
  // Written in English and Korean by hand in app/[locale]/language-exchange/page.tsx.
  "/language-exchange": EN_KO,
  "/guide": ALL,
  "/guide/settle": ALL,
  "/guide/visa": EN_KO,
  "/guide/housing": EN_KO,
  "/guide/money": ALL,
  "/guide/daily": ALL,
  "/guide/work": EN_KO,
  // Only the hero is translated so far; the body is English in every locale.
  "/guide/health": EN_ONLY,
  "/guide/mental-health": EN_KO,
  "/guide/pinch": ["en", "ko", "pt", "es"],
  "/guide/explore": EN_KO,
  "/tools": EN_KO,
  "/tools/phrasebook": EN_KO,
  "/tools/address": ["en", "ko", "pt", "es"],
  "/tools/forms": EN_KO,
  "/vegan": EN_KO,
};

/**
 * Locales a page is also served in, with noindex and no hreflang, because
 * only part of it is translated. Visitors who pick that language keep the
 * translated navigation and whatever sections exist; search engines keep
 * using the indexed versions. Move a locale into ROUTE_LOCALES once the page
 * is mostly translated.
 */
const PARTIAL_LOCALES: Record<string, readonly Locale[]> = Object.fromEntries(
  [
    "/guide/visa",
    "/guide/housing",
    "/guide/work",
    "/guide/health",
    "/guide/mental-health",
    "/guide/pinch",
    "/guide/explore",
    "/tools",
    "/tools/phrasebook",
    "/tools/address",
    "/tools/forms",
    "/vegan",
  ].map((path) => [path, ALL]),
);

function normalize(path: string): string {
  if (!path || path === "/") return "/";
  return path.endsWith("/") ? path.slice(0, -1) : path;
}

/** Locales a page is indexed in (hreflang, sitemap). Unknown paths are English only. */
export function localesFor(path: string): readonly Locale[] {
  return ROUTE_LOCALES[normalize(path)] ?? EN_ONLY;
}

/** True when the page is indexed in this locale. */
export function isIndexedLocale(path: string, locale: Locale): boolean {
  return locale === DEFAULT_LOCALE || localesFor(path).includes(locale);
}

/** True when the page is served in this locale at all (indexed or partial). */
export function hasLocaleVersion(path: string, locale: Locale): boolean {
  const p = normalize(path);
  return isIndexedLocale(p, locale) || (PARTIAL_LOCALES[p]?.includes(locale) ?? false);
}

/** "/guide/visa" + "ko" -> "/ko/guide/visa"; English stays unprefixed. */
export function localizePath(path: string, locale: Locale): string {
  const p = normalize(path);
  if (locale === DEFAULT_LOCALE) return p;
  return p === "/" ? `/${locale}` : `/${locale}${p}`;
}

/** Absolute URL for a page in a locale. */
export function localeUrl(path: string, locale: Locale): string {
  const p = localizePath(path, locale);
  return p === "/" ? SITE_URL : `${SITE_URL}${p}`;
}

/** Split a browser pathname into its locale and the unprefixed path. */
export function splitLocale(pathname: string): { locale: Locale; path: string } {
  const [, first, ...rest] = pathname.split("/");
  if (first && first !== DEFAULT_LOCALE && isLocale(first)) {
    return { locale: first, path: normalize("/" + rest.join("/")) };
  }
  if (first === DEFAULT_LOCALE) {
    return { locale: DEFAULT_LOCALE, path: normalize("/" + rest.join("/")) };
  }
  return { locale: DEFAULT_LOCALE, path: normalize(pathname) };
}

/**
 * Where the language switcher should go: the same page in the new locale, or
 * the nearest parent page that has that locale (an English-only article falls
 * back to its pillar page).
 */
export function switchLocalePath(path: string, locale: Locale): string {
  let p = normalize(path);
  while (!hasLocaleVersion(p, locale)) {
    if (p === "/") break;
    const cut = p.lastIndexOf("/");
    p = cut <= 0 ? "/" : p.slice(0, cut);
  }
  return localizePath(p, locale);
}

/**
 * Localize an internal href ("/guide/visa#arc", "/?x=1") for the current
 * locale. External links, hash-only links, and pages without a version in
 * this locale are returned unchanged (they fall back to English).
 */
export function localizeHref(href: string, locale: Locale): string {
  if (locale === DEFAULT_LOCALE) return href;
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const match = href.match(/^([^?#]*)(.*)$/);
  const path = match?.[1] || "/";
  const suffix = match?.[2] ?? "";
  if (splitLocale(path).locale !== DEFAULT_LOCALE) return href; // already prefixed
  if (!hasLocaleVersion(path, locale)) return href;
  return localizePath(path, locale) + suffix;
}

/** canonical + hreflang alternates for a page, only listing locales it is indexed in. */
export function pageAlternates(path: string, locale: Locale) {
  const locales = localesFor(path);
  const languages: Record<string, string> = {};
  for (const l of locales) languages[HREFLANG[l]] = localeUrl(path, l);
  languages["x-default"] = localeUrl(path, DEFAULT_LOCALE);
  return { canonical: localeUrl(path, locale), languages };
}
