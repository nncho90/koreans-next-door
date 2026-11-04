import type { Metadata } from "next";
import VisaContent from "./VisaContent";
import { articleSummaries } from "@/lib/articles";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/visa";

const META: Metadata = {
  title: "Korea Visa Guide for Foreigners",
  description:
    "Korean visa types for foreigners explained: find the right visa (E-2, D-2, F-2, F-1-D), get your ARC card, and avoid common immigration mistakes.",
  keywords: [
    "Korea visa guide foreigners",
    "Korean visa types",
    "E-2 visa Korea",
    "D-2 student visa Korea",
    "ARC card Korea",
    "alien registration card Korea",
    "F-6 marriage visa Korea",
    "Korean immigration guide expat",
    "how to get visa Korea",
    "Korea visa requirements",
  ],
  openGraph: {
    title: "Korea Visa Guide for Foreigners | Koreans Next Door",
    description:
      "Korean visa types for foreigners explained: find the right visa (E-2, D-2, F-2, F-1-D), get your ARC card, and avoid common immigration mistakes.",
    url: "https://koreansnextdoor.com/guide/visa",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/visa" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/visa">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/visa">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/visa", name: "Visa & Immigration" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Korea Visa Guide for Foreigners (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/visa"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Korean Visa and Immigration" }
          })
        }}
      />
      {/* HowTo steps are English only; other locales skip them. */}
      {locale === "en" && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HowTo",
            "name": "How to apply for an Alien Registration Card (ARC) in Korea",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Prepare required documents",
                "text": "Gather: passport, visa, 1 passport photo (3x4cm), application form (available at Immigration Office), fee of 30,000 KRW."
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Visit your local Immigration Office",
                "text": "Find the nearest Hi Korea Immigration Office at hikorea.go.kr. The main Seoul office is in Mokdong (목동). Bring all documents. Arrive early — wait times can be 2-3 hours."
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Submit your application",
                "text": "Take a number, wait, then submit documents to the officer. Processing takes approximately 2-3 weeks."
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Collect your ARC",
                "text": "Return to the Immigration Office when notified (by text message) to collect your card. Bring your passport."
              }
            ]
          })
        }}
      />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["visa"])}
      />
      <VisaContent articles={articleSummaries("visa")} faqs={GUIDE_FAQS["visa"]} />
    </>
  );
}
