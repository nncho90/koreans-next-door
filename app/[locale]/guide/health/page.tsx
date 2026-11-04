import type { Metadata } from "next";
import HealthContent from "./HealthContent";
import { articleSummaries } from "@/lib/articles";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/health";

const META: Metadata = {
  title: "English-Speaking Doctors in Seoul",
  description:
    "English-speaking doctors and clinics in Seoul: how Korea's clinic system works, which specialist to see, health insurance, and a clinic map.",
  keywords: ["English speaking doctor Seoul", "foreigner clinic Seoul", "English hospital Korea", "doctor Seoul expat", "Seoul medical guide foreigners", "Korea health insurance foreigners"],
  openGraph: {
    title: "English-Speaking Doctors in Seoul | Koreans Next Door",
    description:
      "English-speaking doctors and clinics in Seoul: how Korea's clinic system works, which specialist to see, health insurance, and a clinic map.",
    url: "https://koreansnextdoor.com/guide/health",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/health" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/health">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/health">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/health", name: "Find a Doctor" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Healthcare Guide for Foreigners in Korea (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/health"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Healthcare in South Korea" }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["health"])}
      />
      <HealthContent articles={articleSummaries("health")} faqs={GUIDE_FAQS["health"]} />
    </>
  );
}
