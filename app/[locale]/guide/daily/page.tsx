import type { Metadata } from "next";
import DailyContent from "./DailyContent";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/daily";

const META: Metadata = {
  title: "Daily Life in Korea for Foreigners",
  description:
    "Daily life in Korea for foreigners: recycling rules, phone plans, essential apps, food delivery, Korean addresses, and your driver's license.",
  keywords: [
    "recycling Korea guide",
    "phone plan Korea foreigner",
    "food delivery Korea English",
    "Korean address to English converter",
    "Korea English address converter",
    "Korean postal code 우",
    "how to write Korean address in English",
    "도로명주소 영문 변환",
    "영문주소 변환",
    "essential apps Korea expat",
    "driver's license Korea foreigner",
    "종량제 봉투",
    "Korea daily life expat",
    "Korea SIM card foreigner",
  ],
  openGraph: {
    title: "Daily Life in Korea for Foreigners | Koreans Next Door",
    description:
      "Daily life in Korea for foreigners: recycling rules, phone plans, essential apps, food delivery, Korean addresses, and your driver's license.",
    url: "https://koreansnextdoor.com/guide/daily",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/daily" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/daily">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/daily">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/daily", name: "Daily Life" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Daily Life in Korea Guide for Foreigners (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/daily"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": [
              { "@type": "Thing", "name": "Daily Life in South Korea" },
              { "@type": "Thing", "name": "Korean address conversion" }
            ]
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
            "name": "How to write a Korean road-name address in English",
            "description": "Move the building number before the road name, then add district, city, country, and postal code.",
            "step": [
              { "@type": "HowToStep", "name": "Find the postal code", "text": "In Korean addresses, (우) marks the postal code." },
              { "@type": "HowToStep", "name": "Move the building number", "text": "For English format, put the building number before the road name." },
              { "@type": "HowToStep", "name": "Finish from small to large", "text": "Write road name, district, city, Republic of Korea, and postal code." }
            ],
            "tool": { "@type": "HowToTool", "name": "Korea Road Name Address English API" }
          })
        }}
      />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["daily"])}
      />
      <DailyContent faqs={GUIDE_FAQS["daily"]} />
    </>
  );
}
