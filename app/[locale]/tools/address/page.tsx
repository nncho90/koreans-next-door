import type { Metadata } from "next";
import AddressContent from "./AddressContent";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd, localeUrl, HTML_LANG } from "@/lib/i18n/seo";
import { addressToolCopy } from "@/lib/addressToolCopy";

const PATH = "/tools/address";

const EN = addressToolCopy("en");

const META: Metadata = {
  title: EN.title,
  description: EN.description,
  keywords: [
    "Korean address to English converter",
    "Korean address in English",
    "how to write Korean address in English",
    "Korean apartment address dong ho English",
    "Korea postal code 5 digit",
    "도로명주소 영문 변환",
    "영문주소 변환",
  ],
  openGraph: {
    title: `${EN.title} | Koreans Next Door`,
    description: EN.description,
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
  const c = addressToolCopy(locale);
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
            "@type": "WebApplication",
            name: c.h1,
            description: c.description,
            applicationCategory: "UtilityApplication",
            operatingSystem: "Web",
            inLanguage: HTML_LANG[locale],
            isAccessibleForFree: true,
            url: localeUrl(PATH, locale),
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            inLanguage: HTML_LANG[locale],
            mainEntity: c.faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
      <AddressContent />
    </>
  );
}
