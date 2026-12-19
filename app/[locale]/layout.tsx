import type { Metadata, Viewport } from "next";
import { Geist, Noto_Sans_KR, Caveat } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { notFound } from "next/navigation";
import SeasonalParticles from "@/components/SeasonalParticles";
import { LocaleProvider } from "@/lib/i18n/context";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { HTML_LANG, LOCALES, OG_LOCALE, isLocale } from "@/lib/i18n/routing";
import "../globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const notoSansKR = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  subsets: ["latin"],
  // Variable font: one file set covers every weight. Listing four fixed weights
  // quadrupled the @font-face rules in the render-blocking CSS.
  display: "swap",
});

// Handwriting for the pinboard captions only, scoped to its own variable.
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffd966",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://koreansnextdoor.com"),
  title: {
    template: "%s | Koreans Next Door",
    default: "Koreans Next Door | Seoul Expat Community",
  },
  description:
    "Walking alongside you so we can all feel at home in a foreign land. Koreans Next Door is a Seoul community for internationals and locals.",
  keywords: [
    "Seoul expat community",
    "internationals in Seoul",
    "Seoul English community",
    "Korea foreigner friends",
    "expat Seoul",
    "living in Korea guide",
    "Seoul community for foreigners",
  ],
  authors: [{ name: "Koreans Next Door" }],
  openGraph: {
    title: "Koreans Next Door",
    description:
      "Walking alongside you so we can all feel at home in a foreign land. A hospitality community in Seoul.",
    siteName: "Koreans Next Door",
    url: "https://koreansnextdoor.com",
    type: "website",
    locale: OG_LOCALE.en,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Koreans Next Door | Seoul Expat Community",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Koreans Next Door | Seoul Expat Community",
    description:
      "Walking alongside you so we can all feel at home in a foreign land. A hospitality community in Seoul for internationals.",
  },
  // No root canonical: each indexable page sets its own, so feedback, admin and
  // 404 pages no longer claim to be the home page.
  other: {
    "geo.region": "KR-11",
    "geo.placename": "Seoul, South Korea",
    "geo.position": "37.5665;126.978",
    ICBM: "37.5665, 126.978",
    "naver-site-verification": "715306cb539dc54c55892017f484a5c687afac75",
  },
};

// Every locale is prerendered. Other first segments are rejected by the
// isLocale check below (dynamicParams stays on so the [...rest] catch-all can
// render the site's own not-found page for unknown URLs).

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dictionary = getDictionary(locale);

  return (
    <html lang={HTML_LANG[locale]} className={`${geist.variable} ${notoSansKR.variable} ${caveat.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {/* Organization schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://koreansnextdoor.com/#organization",
              "name": "Koreans Next Door",
              // Gemini and other engines learn the brand as "Koreans Next Door" only and
              // miss KND or 코넥도; these are the names people actually search for.
              "alternateName": ["KND", "코넥도", "Koreans Next Door (KND, 코넥도)"],
              "url": "https://koreansnextdoor.com",
              "logo": "https://koreansnextdoor.com/logo.png",
              "slogan": "Walking alongside you so we can all feel at home in a foreign land.",
              "description": "Walking alongside you so we can all feel at home in a foreign land. A community hospitality group in Seoul, started by friends from Sigwang Church, open to people of every faith and background.",
              "areaServed": { "@type": "City", "name": "Seoul", "addressCountry": "KR" },
              "knowsLanguage": ["en", "ko"],
              "sameAs": [
                "https://www.instagram.com/koreansnextdoor/",
                "https://lu.ma/koreansnextdoor",
                "https://open.kakao.com/o/gWb1KOci"
              ]
            })
          }}
        />
        {/* WebSite schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "@id": "https://koreansnextdoor.com/#website",
              "name": "Koreans Next Door",
              "alternateName": ["KND", "코넥도"],
              "url": "https://koreansnextdoor.com",
              "description": "Seoul guide and community for internationals",
              "publisher": { "@id": "https://koreansnextdoor.com/#organization" },
              "inLanguage": HTML_LANG[locale]
            })
          }}
        />
        <LocaleProvider locale={locale} dictionary={dictionary}>
          {children}
          <SeasonalParticles />
        </LocaleProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
