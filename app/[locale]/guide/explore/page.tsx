import type { Metadata } from "next";
import ExploreContent from "./ExploreContent";
import { PAGE_DATES } from "@/lib/pageDates";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/explore";

const META: Metadata = {
  title: "Explore Seoul: Food and Neighborhoods",
  description:
    "Things to do in Seoul, picked by locals: restaurants, a Seoul vegan map, neighborhood guides, and seasonal tips for internationals living here.",
  keywords: ["best restaurants Sinchon", "vegan restaurants Seoul", "Seoul neighborhood guide", "things to do Seoul", "Seoul food guide", "Seoul expat tips"],
  openGraph: {
    title: "Explore Seoul: Food and Neighborhoods | Koreans Next Door",
    description:
      "Things to do in Seoul, picked by locals: restaurants, a Seoul vegan map, neighborhood guides, and seasonal tips for internationals living here.",
    url: "https://koreansnextdoor.com/guide/explore",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/explore" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/explore">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/explore">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/explore", name: "Explore Seoul" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Explore Seoul: Neighborhood and Food Guide for Foreigners (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/explore"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Seoul Neighborhoods and Food Culture" }
          })
        }}
      />
      <ExploreContent />
    </>
  );
}
