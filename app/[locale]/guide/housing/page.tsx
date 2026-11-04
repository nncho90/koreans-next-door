import type { Metadata } from "next";
import HousingContent from "./HousingContent";
import { articleSummaries } from "@/lib/articles";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/housing";

const META: Metadata = {
  title: "Housing Guide for Foreigners in Seoul",
  description:
    "Renting in Seoul as a foreigner: jeonse vs wolse, deposits, lease red flags, deposit insurance, and a neighborhood picker to help you rent safely.",
  keywords: [
    "Seoul apartment guide foreigner",
    "jeonse wolse explained",
    "rent Korea foreigner",
    "Seoul housing guide expat",
    "lease contract Korea English",
  ],
  openGraph: {
    title: "Housing Guide for Foreigners in Seoul | Koreans Next Door",
    description:
      "Renting in Seoul as a foreigner: jeonse vs wolse, deposits, lease red flags, deposit insurance, and a neighborhood picker to help you rent safely.",
    url: "https://koreansnextdoor.com/guide/housing",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/housing" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/housing">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/housing">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/housing", name: "Housing" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Housing Guide for Foreigners in Seoul (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/housing"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Renting Housing in Seoul, South Korea" }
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
            "name": "How to rent an apartment in Seoul as a foreigner",
            "step": [
              {
                "@type": "HowToStep",
                "position": 1,
                "name": "Decide your budget and rental type",
                "text": "Choose between jeonse (전세, large deposit, no monthly rent), wolse (월세, smaller deposit + monthly rent), or monthly rental. Monthly rent in Seoul ranges from 500,000 KRW to 3,000,000+ KRW depending on area."
              },
              {
                "@type": "HowToStep",
                "position": 2,
                "name": "Find a real estate agent (부동산)",
                "text": "Visit local 부동산 offices near your target neighborhood. Bring your ARC, proof of income, and be ready to communicate your budget and preferences."
              },
              {
                "@type": "HowToStep",
                "position": 3,
                "name": "View apartments and check for red flags",
                "text": "Verify the landlord's ownership at the Korea Court Registry (등기부등본). Check for liens, confirm the address matches your contract. Avoid buildings with existing mortgages larger than your deposit."
              },
              {
                "@type": "HowToStep",
                "position": 4,
                "name": "Sign the lease contract (임대차계약서)",
                "text": "Have a Korean speaker review the contract. Ensure it includes the correct deposit amount, monthly rent, lease term (usually 2 years), and the landlord's real name and address."
              },
              {
                "@type": "HowToStep",
                "position": 5,
                "name": "Protect your deposit",
                "text": "Register your move-in (전입신고) at your local district office (주민센터) within 14 days. Apply for a confirmed date (확정일자) immediately. This protects your deposit legally."
              }
            ]
          })
        }}
      />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["housing"])}
      />
      <HousingContent articles={articleSummaries("housing")} faqs={GUIDE_FAQS["housing"]} />
    </>
  );
}
