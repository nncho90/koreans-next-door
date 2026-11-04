import type { Metadata } from "next";
import MentalHealthContent from "./MentalHealthContent";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/mental-health";

const META: Metadata = {
  title: "Mental Health Support in Korea",
  description:
    "Mental health support for foreigners in Korea: English-speaking therapists in Seoul, crisis hotlines, culture shock stages, and self-care tips.",
  keywords: [
    "English therapist Seoul",
    "mental health expat Korea",
    "culture shock Korea",
    "counseling Korea English",
    "Seoul psychologist English",
    "mental health foreigner Korea",
    "expat wellbeing Seoul",
  ],
  openGraph: {
    title: "Mental Health Support in Korea | Koreans Next Door",
    description:
      "Mental health support for foreigners in Korea: English-speaking therapists in Seoul, crisis hotlines, culture shock stages, and self-care tips.",
    url: "https://koreansnextdoor.com/guide/mental-health",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/mental-health" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/mental-health">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/mental-health">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/mental-health", name: "Mental Health" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Mental Health Guide for Foreigners Living in Korea (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/mental-health"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Mental Health and Wellbeing in South Korea" }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["mental-health"])}
      />
      <MentalHealthContent faqs={GUIDE_FAQS["mental-health"]} />
    </>
  );
}
