import type { Metadata } from "next";
import PinchContent from "./PinchContent";
import { PAGE_DATES } from "@/lib/pageDates";
import { GUIDE_FAQS } from "@/lib/faqData";
import { faqPageJsonLd } from "@/lib/jsonLd";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, HTML_LANG, localizedHeadline, localeUrl } from "@/lib/i18n/seo";

const PATH = "/guide/pinch";

const META: Metadata = {
  title: "Seoul Emergency Guide for Foreigners",
  description:
    "Seoul emergency guide for foreigners: emergency numbers with English help, Korean etiquette and unwritten rules, and who to ask when stuck.",
  keywords: ["Korea cultural tips foreigners", "Seoul emergency numbers English", "unwritten rules Korea", "Korea etiquette guide", "foreigner Seoul help"],
  openGraph: {
    title: "Seoul Emergency Guide for Foreigners | Koreans Next Door",
    description:
      "Seoul emergency guide for foreigners: emergency numbers with English help, Korean etiquette and unwritten rules, and who to ask when stuck.",
    url: "https://koreansnextdoor.com/guide/pinch",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide/pinch" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/pinch">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/pinch">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: "/guide/pinch", name: "In a Pinch" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": localizedHeadline(PATH, locale, "Seoul Emergency Guide for Foreigners (2026)"),
            "datePublished": "2026-01-01",
            "dateModified": PAGE_DATES["/guide/pinch"],
            "author": { "@type": "Organization", "name": "Koreans Next Door", "url": "https://koreansnextdoor.com" },
            "publisher": { "@type": "Organization", "name": "Koreans Next Door", "logo": { "@type": "ImageObject", "url": "https://koreansnextdoor.com/logo.png" } },
            "url": localeUrl(PATH, locale),
            "mainEntityOfPage": localeUrl(PATH, locale),
            "inLanguage": HTML_LANG[locale],
            "about": { "@type": "Thing", "name": "Emergency Services in Seoul, South Korea" }
          })
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={faqPageJsonLd(GUIDE_FAQS["pinch"])}
      />
      <PinchContent faqs={GUIDE_FAQS["pinch"]} />
    </>
  );
}
