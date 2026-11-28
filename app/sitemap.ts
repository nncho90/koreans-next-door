import { MetadataRoute } from "next";
import { PAGE_DATES, type DatedPath } from "@/lib/pageDates";
import { HREFLANG, DEFAULT_LOCALE, localeUrl, localesFor } from "@/lib/i18n/routing";

// /chat is left out on purpose: nothing on the site links to it (it is shared in KakaoTalk).
const ENTRIES: { path: DatedPath; changeFrequency: "weekly" | "monthly"; priority: number }[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/language-exchange", changeFrequency: "weekly", priority: 0.8 },
  // Guide hub
  { path: "/guide", changeFrequency: "weekly", priority: 0.9 },
  // Getting Started
  { path: "/guide/settle", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/visa", changeFrequency: "monthly", priority: 0.8 },
  // Living Here
  { path: "/guide/housing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/money", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/daily", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/work", changeFrequency: "monthly", priority: 0.8 },
  // Wellbeing
  { path: "/guide/health", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/mental-health", changeFrequency: "monthly", priority: 0.8 },
  { path: "/guide/pinch", changeFrequency: "monthly", priority: 0.8 },
  // Discover
  { path: "/guide/explore", changeFrequency: "monthly", priority: 0.8 },
  // In-depth articles (English only)
  { path: "/guide/updates", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/digital-nomad-visa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/e2-to-e7-visa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/f-2-7-points-visa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/f-2-r-regional-visa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/kiip", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/visa/path-to-permanent-residency", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/money/flat-tax-19-percent", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/money/pension-refund", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/money/year-end-tax-settlement", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/health/national-health-insurance", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/housing/jeonse-fraud-checklist", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/settle/making-friends-in-seoul", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guide/updates/2026", changeFrequency: "monthly", priority: 0.7 },
  // Tools
  { path: "/tools", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tools/phrasebook", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/address", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/forms", changeFrequency: "monthly", priority: 0.7 },
  // Standalone
  { path: "/vegan", changeFrequency: "monthly", priority: 0.8 },
];

// One <url> per page per locale it has, each listing every sibling locale
// plus x-default (English) so hreflang is reciprocal in the sitemap too.
export default function sitemap(): MetadataRoute.Sitemap {
  return ENTRIES.flatMap(({ path, changeFrequency, priority }) => {
    const locales = localesFor(path);
    const languages: Record<string, string> = {};
    for (const l of locales) languages[HREFLANG[l]] = localeUrl(path, l);
    languages["x-default"] = localeUrl(path, DEFAULT_LOCALE);
    return locales.map((locale) => ({
      url: localeUrl(path, locale),
      lastModified: PAGE_DATES[path],
      changeFrequency,
      priority,
      alternates: { languages },
    }));
  });
}
