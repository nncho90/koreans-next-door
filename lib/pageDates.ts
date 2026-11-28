import type { Locale } from "@/lib/i18n/types";

/**
 * Last real content change per URL path (YYYY-MM-DD).
 *
 * Source of truth for the sitemap lastModified, Article JSON-LD dateModified,
 * and the visible "Last updated" line on guide pages, so all three agree.
 * Dates come from `git log -1 --format=%cs` on each page's content files
 * (its app/ folder, its components/ folder and its lib/*Data.ts file).
 * Bump a date by hand when you change what a page says, not when you only
 * touch metadata or styling.
 */
export const PAGE_DATES = {
  "/": "2026-11-04",
  "/about": "2026-11-04",
  "/language-exchange": "2026-11-29",
  "/guide": "2026-11-04",
  "/guide/settle": "2026-11-04",
  "/guide/visa": "2026-11-04",
  "/guide/housing": "2026-11-04",
  "/guide/money": "2026-11-04",
  "/guide/daily": "2026-07-13",
  "/guide/work": "2026-05-19",
  "/guide/health": "2026-11-04",
  "/guide/mental-health": "2026-07-13",
  "/guide/pinch": "2026-05-19",
  "/guide/explore": "2026-05-19",
  // In-depth articles (content/articles): date = lastVerified.
  "/guide/updates": "2026-11-04",
  "/guide/visa/digital-nomad-visa": "2026-11-04",
  "/guide/visa/e2-to-e7-visa": "2026-11-04",
  "/guide/visa/f-2-7-points-visa": "2026-11-04",
  "/guide/visa/f-2-r-regional-visa": "2026-11-04",
  "/guide/visa/kiip": "2026-11-04",
  "/guide/visa/path-to-permanent-residency": "2026-11-04",
  "/guide/money/flat-tax-19-percent": "2026-11-04",
  "/guide/money/pension-refund": "2026-11-04",
  "/guide/money/year-end-tax-settlement": "2026-11-04",
  "/guide/health/national-health-insurance": "2026-11-04",
  "/guide/housing/jeonse-fraud-checklist": "2026-11-04",
  "/guide/settle/making-friends-in-seoul": "2026-11-04",
  "/guide/updates/2026": "2026-11-04",
  "/tools": "2026-11-04",
  "/tools/phrasebook": "2026-05-02",
  "/tools/address": "2026-05-02",
  "/tools/forms": "2026-05-19",
  "/vegan": "2026-04-01",
} as const;

export type DatedPath = keyof typeof PAGE_DATES;

const PREFIX: Record<Locale, string> = {
  en: "Last updated: ",
  ko: "마지막 업데이트: ",
  ja: "最終更新: ",
  "zh-CN": "最后更新: ",
  "zh-TW": "最後更新: ",
  pt: "Última atualização: ",
  es: "Última actualización: ",
};

const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const PT_MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const ES_MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** "Last updated: July 2026" in the given locale. Hand-built so server and client render the same string. */
export function lastUpdatedLabel(path: DatedPath, locale: Locale): string {
  const [y, m] = PAGE_DATES[path].split("-").map(Number);
  const i = m - 1;
  let when: string;
  switch (locale) {
    case "ko":
      when = `${y}년 ${m}월`;
      break;
    case "ja":
    case "zh-CN":
    case "zh-TW":
      when = `${y}年${m}月`;
      break;
    case "pt":
      when = `${PT_MONTHS[i]} de ${y}`;
      break;
    case "es":
      when = `${ES_MONTHS[i]} de ${y}`;
      break;
    default:
      when = `${EN_MONTHS[i]} ${y}`;
  }
  return (PREFIX[locale] ?? PREFIX.en) + when;
}
