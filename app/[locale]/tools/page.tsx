import type { Metadata } from "next";
import ToolsContent from "./ToolsContent";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, localeUrl } from "@/lib/i18n/seo";

const PATH = "/tools";

const META: Metadata = {
  title: "Korea Tools for Foreigners",
  description:
    "Free tools for foreigners in Korea: a Korean address to English converter, a phrasebook for real situations, and a Korean form decoder.",
  keywords: [
    "Korea expat tools",
    "Korean address converter",
    "Korean phrasebook",
    "Korean form decoder",
    "daily life in Korea tools",
    "useful Korea tools",
  ],
  openGraph: {
    title: "Korea Tools for Foreigners | Koreans Next Door",
    description:
      "Free tools for foreigners in Korea: a Korean address to English converter, a phrasebook for real situations, and a Korean form decoder.",
    url: "https://koreansnextdoor.com/tools",
  },
  alternates: { canonical: "https://koreansnextdoor.com/tools" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/tools">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/tools">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/tools", name: "Tools" }])}
      />
      {/* FAQ answers in the markup are English; the Korean page shows its own copy. */}
      {locale === "en" && (
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: [
              {
                "@type": "Question",
                name: "Which tool should I use first?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Use the address converter when you fill in an address, the phrasebook when you need to say something out loud, and the form decoder when a Korean document leaves you stuck.",
                },
              },
              {
                "@type": "Question",
                name: "Do I need to read Korean to use these?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. Everything is explained in English, and the phrasebook shows the Korean text you can hand over on your phone.",
                },
              },
              {
                "@type": "Question",
                name: "Are these tools free?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. They are free to use on the site.",
                },
              },
            ],
          }),
        }}
      />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Koreans Next Door tools",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                url: localeUrl("/tools/address", locale),
                name: "Korean Address to English Converter",
              },
              {
                "@type": "ListItem",
                position: 2,
                url: localeUrl("/tools/phrasebook", locale),
                name: "Korean Phrasebook",
              },
              {
                "@type": "ListItem",
                position: 3,
                url: localeUrl("/tools/forms", locale),
                name: "Korean Form Decoder",
              },
            ],
          }),
        }}
      />
      <ToolsContent />
    </>
  );
}
