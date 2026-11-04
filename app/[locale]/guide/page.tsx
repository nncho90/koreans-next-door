import type { Metadata } from "next";
import GuideHubContent from "./GuideHubContent";
import { articleSummaries } from "@/lib/articles";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd } from "@/lib/i18n/seo";

const PATH = "/guide";

const META: Metadata = {
  title: "Seoul Guide for Foreigners: All Topics",
  description:
    "Seoul guide for foreigners and expats: visas, housing, banking, healthcare, daily life, work and mental health, written by people who live here.",
  keywords: [
    "Seoul guide foreigners",
    "expat guide Korea",
    "living in Seoul guide",
    "Korea foreigner resource",
    "Seoul expat tips 2026",
  ],
  openGraph: {
    title: "Seoul Guide for Foreigners: All Topics | Koreans Next Door",
    description:
      "Seoul guide for foreigners and expats: visas, housing, banking, healthcare, daily life, work and mental health, written by people who live here.",
    url: "https://koreansnextdoor.com/guide",
  },
  alternates: { canonical: "https://koreansnextdoor.com/guide" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }])}
      />
      <GuideHubContent articles={articleSummaries()} />
    </>
  );
}
