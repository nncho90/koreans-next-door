import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleView from "@/components/guide/article/ArticleView";
import { plainText } from "@/components/guide/article/RichText";
import { PILLAR_NAMES, articlePath, articlesFor, getArticle, type Article } from "@/lib/articles";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { ogCard } from "@/lib/ogCard";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, localeUrl, SITE_URL } from "@/lib/i18n/seo";

/**
 * Shared pieces for the article routes at app/[locale]/guide/{pillar}/[slug].
 * Each route file is a thin wrapper that passes its pillar, so every article
 * page renders and indexes the same way. Articles are English only: they are
 * not in ROUTE_LOCALES, so resolvePageLocale 404s every other locale.
 */

type Params = Promise<{ locale: string; slug: string }>;

const ORG = { "@id": "https://koreansnextdoor.com/#organization", "@type": "Organization", name: "Koreans Next Door", url: "https://koreansnextdoor.com" };

/**
 * English only, one entry per article in the pillar. Next calls this once per
 * parent locale and merges each result over that locale, and a parent locale
 * with no results would leave the slug unset for the whole route. So every
 * call returns the same { locale: "en", slug } pairs; duplicates are dropped,
 * and /ko/guide/visa/kiip etc. are never generated (404 via dynamicParams).
 */
export function articleStaticParams(pillar: string): { locale: string; slug: string }[] {
  return articlesFor(pillar).map((a) => ({ locale: "en", slug: a.slug }));
}

async function load(pillar: string, params: Params): Promise<Article> {
  const { slug } = await params;
  const article = getArticle(pillar, slug);
  if (!article) notFound();
  await resolvePageLocale(params, articlePath(article));
  return article;
}

export async function articleMetadata(pillar: string, params: Params): Promise<Metadata> {
  const article = await load(pillar, params);
  const path = articlePath(article);
  // metaTitle is already up to 60 characters; the " | Koreans Next Door"
  // template would push it past what search results show, so it is dropped
  // when the full title would exceed 65 characters.
  const branded = `${article.metaTitle} | Koreans Next Door`;
  return pageMetadata(path, "en", {
    title: branded.length <= 65 ? article.metaTitle : { absolute: article.metaTitle },
    description: article.description,
    openGraph: {
      type: "article",
      title: branded,
      description: article.description,
      modifiedTime: article.lastVerified,
    },
    twitter: { card: "summary_large_image", title: article.metaTitle, description: article.description },
  });
}

/** Breadcrumb trail after Home: Seoul Guide, the pillar page, the article. */
function trailFor(article: Article): { path: string; name: string }[] {
  const pillarPath = `/guide/${article.pillar}`;
  return [
    { path: "/guide", name: "Seoul Guide" },
    { path: pillarPath, name: PILLAR_NAMES[article.pillar] ?? article.pillar },
    { path: articlePath(article), name: article.h1 },
  ];
}

export async function ArticleRoute({ pillar, params }: { pillar: string; params: Params }) {
  const article = await load(pillar, params);
  const path = articlePath(article);
  const url = localeUrl(path, "en");
  const trail = trailFor(article);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={breadcrumbJsonLd("en", trail)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.h1,
            description: article.description,
            datePublished: article.lastVerified,
            dateModified: article.lastVerified,
            author: ORG,
            publisher: { ...ORG, logo: { "@type": "ImageObject", url: "https://koreansnextdoor.com/logo.png" } },
            inLanguage: "en",
            url,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            // The proxy serves generated images at their internal /en/... address.
            image: `${SITE_URL}/en${path}/opengraph-image`,
          }),
        }}
      />
      {article.faqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={faqPageJsonLd(article.faqs.map((f) => ({ q: plainText(f.q), a: plainText(f.a) })))}
        />
      )}
      <ArticleView
        article={article}
        trail={[{ href: "/", name: "Home" }, ...trail.map((c) => ({ href: c.path, name: c.path === path ? shortCrumb(article) : c.name }))]}
      />
    </>
  );
}

/** The visible breadcrumb uses the short title before the colon, so the trail stays on one line. */
function shortCrumb(article: Article): string {
  return article.metaTitle.split(":")[0].trim();
}

/* Open Graph card */

export const OG_SIZE = { width: 1200, height: 630 };

/** Two short display lines per article for the 86px card headline. */
const OG_LINES: Record<string, [string, string]> = {
  "visa/path-to-permanent-residency": ["Your path to", "F-5 residency"],
  "visa/e2-to-e7-visa": ["From E-2", "to E-7"],
  "visa/f-2-7-points-visa": ["F-2-7 points:", "80 to pass"],
  "visa/f-2-r-regional-visa": ["F-2-R", "regional visa"],
  "visa/kiip": ["KIIP levels,", "fees, sign-up"],
  "visa/digital-nomad-visa": ["Digital nomad", "visa F-1-D"],
  "money/flat-tax-19-percent": ["The 19%", "flat tax"],
  "money/year-end-tax-settlement": ["Year-end tax", "settlement"],
  "money/pension-refund": ["Your pension", "refund"],
  "health/national-health-insurance": ["Health insurance", "for foreigners"],
  "housing/jeonse-fraud-checklist": ["Jeonse fraud", "checklist"],
  "settle/making-friends-in-seoul": ["Making friends", "in Seoul"],
  "updates/2026": ["What changed", "in 2026"],
};

export async function articleOgImage(pillar: string, params: Promise<{ slug: string }>) {
  const { slug } = await params;
  const article = getArticle(pillar, slug);
  if (!article) notFound();
  const [line1, line2] = OG_LINES[`${pillar}/${slug}`] ?? [shortCrumb(article), ""];
  return ogCard({
    pill: (PILLAR_NAMES[pillar] ?? "Seoul Guide").toUpperCase(),
    line1,
    line2,
    // The card font has no ₩ glyph.
    sub: article.description.replace(/₩\s?/g, "KRW "),
  });
}
