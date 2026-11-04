import type { Metadata } from "next";
import MoneyContent from "./MoneyContent";
import { articleSummaries } from "@/lib/articles";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/money";

const META: Metadata = {
  title: "Banking in Korea for Foreigners",
  description:
    "Money in Korea for foreigners: opening a bank account, sending money abroad, the cost of living in Seoul, income tax, and your pension refund.",
  keywords: [
    "bank account Korea foreigner",
    "send money Korea",
    "cost of living Seoul",
    "Korea income tax expat",
    "pension refund Korea",
    "Wise Sentbe Korea transfer",
    "Hana Bank foreigner",
    "Seoul monthly expenses",
  ],
  openGraph: {
    title: "Banking in Korea for Foreigners | Koreans Next Door",
    description:
      "Money in Korea for foreigners: opening a bank account, sending money abroad, the cost of living in Seoul, income tax, and your pension refund.",
    url: "https://koreansnextdoor.com/guide/money",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/money" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/money">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/money">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/money", name: "Money & Banking" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Money & Banking Guide for Foreigners in Korea (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/money"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Banking and Finance in South Korea" }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["money"])}
      />
      <MoneyContent articles={articleSummaries("money")} faqs={GUIDE_FAQS["money"]} />
    </>
  );
}
