import type { Metadata } from "next";
import FormsContent from "./FormsContent";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd } from "@/lib/i18n/seo";

const PATH = "/tools/forms";

const META: Metadata = {
  title: "Korean Form Decoder in English",
  description:
    "Korean forms explained in English, field by field: hospital registration, ARC application, bank account, address change and phone plan forms.",
  keywords: [
    "Korean hospital form English translation",
    "Korean bank form guide foreigners",
    "ARC form English help Korea",
    "Korean bureaucratic forms explained",
    "foreigner form guide Korea",
    "진료 신청서 영어",
    "외국인등록 신청서 English",
    "Korean form decoder",
  ],
  openGraph: {
    title: "Korean Form Decoder in English | Koreans Next Door",
    description:
      "Korean forms explained in English, field by field: hospital registration, ARC application, bank account, address change and phone plan forms.",
    url: "https://koreansnextdoor.com/tools/forms",
  },
  alternates: { canonical: "https://koreansnextdoor.com/tools/forms" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/forms">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/tools/forms">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/tools", name: "Tools" }, { path: "/tools/forms", name: "Form Decoder" }])}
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
                name: "What kinds of forms does this cover?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "It focuses on the Korean bureaucracy people actually run into: hospitals, banks, ARC-related forms, address changes, and phone plans.",
                },
              },
              {
                "@type": "Question",
                name: "Is this a translation service?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "No. It explains the fields in plain English so you can fill the form yourself with more confidence.",
                },
              },
              {
                "@type": "Question",
                name: "Why have its own page?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Form help is a separate search need and works best when people can land directly on it.",
                },
              },
            ],
          }),
        }}
      />
      )}
      <FormsContent />
    </>
  );
}
