import healthNhis from "@/content/articles/health--national-health-insurance.json";
import housingJeonse from "@/content/articles/housing--jeonse-fraud-checklist.json";
import moneyFlatTax from "@/content/articles/money--flat-tax-19-percent.json";
import moneyPension from "@/content/articles/money--pension-refund.json";
import moneyYearEnd from "@/content/articles/money--year-end-tax-settlement.json";
import settleFriends from "@/content/articles/settle--making-friends-in-seoul.json";
import updates2026 from "@/content/articles/updates--2026.json";
import visaNomad from "@/content/articles/visa--digital-nomad-visa.json";
import visaE2E7 from "@/content/articles/visa--e2-to-e7-visa.json";
import visaF27 from "@/content/articles/visa--f-2-7-points-visa.json";
import visaF2R from "@/content/articles/visa--f-2-r-regional-visa.json";
import visaKiip from "@/content/articles/visa--kiip.json";
import visaPr from "@/content/articles/visa--path-to-permanent-residency.json";

/**
 * In-depth guide articles (English only), one JSON file each in
 * content/articles/{pillar}--{slug}.json. Served at /guide/{pillar}/{slug}.
 */

export type ArticleBlock =
  | { type: "p"; text: string }
  | { type: "ul" | "ol"; items: string[] }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "callout"; tone: "warn" | "info" | "tip"; text: string };

export interface Article {
  pillar: string;
  slug: string;
  metaTitle: string;
  description: string;
  h1: string;
  answer: string;
  lastVerified: string;
  koreanTerms: { en: string; ko: string }[];
  sections: { heading: string; blocks: ArticleBlock[] }[];
  faqs: { q: string; a: string }[];
  sources: { label: string; url: string; accessed: string }[];
  related: string[];
}

export const ARTICLES: Article[] = [
  visaPr,
  visaE2E7,
  visaF27,
  visaF2R,
  visaKiip,
  visaNomad,
  moneyFlatTax,
  moneyYearEnd,
  moneyPension,
  healthNhis,
  housingJeonse,
  settleFriends,
  updates2026,
] as Article[];

export function articlePath(a: Pick<Article, "pillar" | "slug">): string {
  return `/guide/${a.pillar}/${a.slug}`;
}

export function getArticle(pillar: string, slug: string): Article | undefined {
  return ARTICLES.find((a) => a.pillar === pillar && a.slug === slug);
}

export function articlesFor(pillar: string): Article[] {
  return ARTICLES.filter((a) => a.pillar === pillar);
}

/** Title + one-line description, small enough to pass to client components. */
export interface ArticleSummary {
  href: string;
  title: string;
  description: string;
}

export function articleSummaries(pillar?: string): ArticleSummary[] {
  return (pillar ? articlesFor(pillar) : ARTICLES).map((a) => ({
    href: articlePath(a),
    title: a.h1,
    description: a.description,
  }));
}

/** Pillar page names for breadcrumbs and the "related" cards. */
export const PILLAR_NAMES: Record<string, string> = {
  settle: "Settle In",
  visa: "Visa & Immigration",
  housing: "Housing",
  money: "Money & Banking",
  daily: "Daily Life",
  work: "Working in Korea",
  health: "Healthcare",
  "mental-health": "Mental Health",
  pinch: "In a Pinch",
  explore: "Explore Seoul",
  updates: "What Changed",
};

/** A "related" id ("visa", "visa/kiip", "updates/2026") as a link target, or undefined if it does not exist. */
export function resolveRelated(id: string): { href: string; title: string; description?: string } | undefined {
  const [pillar, slug] = id.split("/");
  if (slug) {
    const a = getArticle(pillar, slug);
    return a ? { href: articlePath(a), title: a.h1, description: a.description } : undefined;
  }
  const name = PILLAR_NAMES[pillar];
  if (!name) return undefined;
  return { href: pillar === "updates" ? "/guide/updates" : `/guide/${pillar}`, title: name };
}
