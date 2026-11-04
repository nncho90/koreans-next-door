import type { Metadata } from "next";
import AddressContent from "./AddressContent";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, localeUrl } from "@/lib/i18n/seo";

const PATH = "/tools/address";

const META: Metadata = {
  title: "Korean Address to English Converter",
  description:
    "Convert a Korean road-name address into English mailing format, and learn where the building number, district, city and postal code go.",
  keywords: [
    "Korean address to English converter",
    "Korea English address converter",
    "Korean road name address English",
    "how to write Korean address in English",
    "Korean postal code 우",
    "도로명주소 영문 변환",
    "영문주소 변환",
  ],
  openGraph: {
    title: "Korean Address to English Converter | Koreans Next Door",
    description:
      "Convert a Korean road-name address into English mailing format, and learn where the building number, district, city and postal code go.",
    url: "https://koreansnextdoor.com/tools/address",
  },
  alternates: { canonical: "https://koreansnextdoor.com/tools/address" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/tools/address">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/tools/address">) {
  const locale = await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/tools", name: "Tools" }, { path: "/tools/address", name: "Address Converter" }])}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Korean Address to English Converter",
            applicationCategory: "UtilityApplication",
            operatingSystem: "Web",
            url: localeUrl("/tools/address", locale),
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
          }),
        }}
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
                name: "Is this the official English address format?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "Yes. The page follows the Road Name Address English API output and shows the usual mailing order clearly.",
                },
              },
              {
                "@type": "Question",
                name: "Will this cost money?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "The page is free. The live lookup only depends on the Juso approval key being configured on the server.",
                },
              },
              {
                "@type": "Question",
                name: "Why is the postal code at the end?",
                acceptedAnswer: {
                  "@type": "Answer",
                  text: "For English mailing format, the postal code is typically written at the end, after the country.",
                },
              },
            ],
          }),
        }}
      />
      )}
      <AddressContent />
    </>
  );
}
