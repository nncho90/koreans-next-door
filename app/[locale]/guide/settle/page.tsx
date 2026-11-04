import type { Metadata } from "next";
import SettleContent from "./SettleContent";
import { articleSummaries } from "@/lib/articles";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/settle";

const META: Metadata = {
  title: "Settle in Seoul: First Week Checklist",
  description:
    "Moving to Seoul? A first week checklist for foreigners: ARC registration, bank account, phone plan, T-money card, health insurance and apps.",
  keywords: ["moving to Seoul guide", "ARC card Korea", "Seoul expat first week", "foreigner registration Korea", "Seoul bank account", "Seoul phone plan"],
  openGraph: {
    title: "Settle in Seoul: First Week Checklist | Koreans Next Door",
    description:
      "Moving to Seoul? A first week checklist for foreigners: ARC registration, bank account, phone plan, T-money card, health insurance and apps.",
    url: "https://koreansnextdoor.com/guide/settle",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/settle" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/settle">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/settle">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/settle", name: "Settle in Seoul" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "The Complete Guide to Settling in Seoul (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/settle"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Settling in Seoul, South Korea" }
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
            "name": "How to settle in Seoul as a foreigner",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Register your Alien Registration Card (ARC)",
                "text": "Visit your local Immigration Office within 90 days of arrival with your passport and a 3x4cm photo. The ARC is required for almost everything in Korea."
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Open a Korean bank account",
                "text": "Take your ARC, passport, and phone number to Hana Bank, Shinhan Bank, or KB Kookmin Bank. Most branches near universities have English-speaking staff."
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "Get a Korean phone plan",
                "text": "Visit a KT, SKT, or LG U+ store with your ARC and passport. Plans start from 33,000 KRW/month. MVNO options like KT M-Mobile are cheaper."
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Enroll in National Health Insurance (NHIS)",
                "text": "Foreigners staying 6+ months are automatically enrolled. Your employer handles enrollment for work visas. Visit your local NHIS office if needed."
              },
              {
                "@type": "HowToStep",
                "position": 5,
                "name": "Set up essential apps",
                "text": "Download KakaoTalk, Naver Maps (or Kakao Maps), Baemin or Coupang Eats for delivery, Toss or KakaoBank for banking."
              }
            ]
          })
        }}
      />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["settle"])}
      />
      <SettleContent articles={articleSummaries("settle")} faqs={GUIDE_FAQS["settle"]} />
    </>
  );
}
