import type { Metadata } from "next";
import PhrasebookContent from "./PhrasebookContent";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd } from "@/lib/i18n/seo";

const PATH = "/tools/phrasebook";

const META: Metadata = {
  title: "Korean Phrasebook for Foreigners",
  description:
    "Korean phrases for foreigners in real situations: hospital, bank, landlord, taxi and emergencies. Tap a phrase to show it full screen to a local.",
  keywords: [
    "Korean phrases hospital English",
    "useful Korean phrases expats",
    "Korean emergency phrases English",
    "Korean for foreigners in Korea",
    "Korean phrasebook situations",
    "Korean phrases bank",
    "Korean phrases landlord",
    "Korean phrases immigration ARC",
    "show Korean to Korean speaker",
    "Korean phrases daily life Seoul",
  ],
  openGraph: {
    title: "Korean Phrasebook for Foreigners | Koreans Next Door",
    description:
      "Korean phrases for foreigners in real situations: hospital, bank, landlord, taxi and emergencies. Tap a phrase to show it full screen to a local.",
    url: "https://koreansnextdoor.com/tools/phrasebook",
  },
  alternates: { canonical: "https://koreansnextdoor.com/tools/phrasebook" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/phrasebook">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/tools/phrasebook">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/tools", name: "Tools" }, { path: "/tools/phrasebook", name: "Korean Phrasebook" }])}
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
                name: "Can I hand this to a Korean speaker?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. The phrasebook is made for showing your phone to a Korean speaker in the moment.",
                },
              },
              {
                "@type": "Question",
                name: "Does it work offline?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The phrases themselves do. Some extra features may need a connection, but the main phrasebook is usable without one.",
                },
              },
              {
                "@type": "Question",
                name: "Why make it a separate page?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It has its own search intent and works better when people can find it directly instead of digging through a bigger guide.",
                },
              },
            ],
          }),
        }}
      />
      )}
      <PhrasebookContent />
    </>
  );
}
