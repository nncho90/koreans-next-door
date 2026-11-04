import type { Metadata } from "next";
import WorkContent from "./WorkContent";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/work";

const META: Metadata = {
  title: "Working in Korea: Guide for Foreigners",
  description:
    "Working in Korea as a foreigner: employment contracts, labor rights, severance pay, workplace culture, and where to look for jobs in Seoul.",
  keywords: [
    "work visa Korea foreigner",
    "Korean employment contract",
    "labor rights Korea expat",
    "Korean workplace culture",
    "working in Korea guide",
    "foreigner job Korea",
    "4대보험 foreigner",
    "severance pay Korea expat",
  ],
  openGraph: {
    title: "Working in Korea: Guide for Foreigners | Koreans Next Door",
    description:
      "Working in Korea as a foreigner: employment contracts, labor rights, severance pay, workplace culture, and where to look for jobs in Seoul.",
    url: "https://koreansnextdoor.com/guide/work",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/work" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/work">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/work">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/work", name: "Working in Korea" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Working in Korea Guide for Foreigners (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/work"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Employment in South Korea" }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["work"])}
      />
      <WorkContent faqs={GUIDE_FAQS["work"]} />
    </>
  );
}
