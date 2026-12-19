import type { Metadata } from "next";
import HomeContent from "./HomeContent";
import { resolvePageLocale, pageMetadata } from "@/lib/i18n/seo";
import { fetchLumaEvents } from "@/lib/luma";
import { wrappedIsOn } from "@/lib/wrappedCopy";
import type { PastEvent } from "@/app/api/luma/past/route";

const PATH = "/";
const SITE = "https://koreansnextdoor.com";

// Rebuild the home page at most hourly so the Luma events in its HTML stay fresh.
export const revalidate = 3600;

const META: Metadata = {
  title: "Koreans Next Door | Seoul Expat Community",
  description: "Walking alongside you so we can all feel at home in a foreign land. Koreans Next Door is a Seoul community for internationals and locals.",
  keywords: ["Seoul expat community", "internationals in Seoul", "meet people Seoul", "Seoul English speakers", "Korea foreigner community"],
  openGraph: {
    title: "Koreans Next Door | Seoul Expat Community",
    description: "Walking alongside you so we can all feel at home in a foreign land. A hospitality community for internationals in Seoul.",
    url: SITE,
  },
  alternates: { canonical: SITE },
};

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

// null means Luma could not be reached; the client then retries on its own.
async function loadEvents(period: "future" | "past"): Promise<PastEvent[] | null> {
  try {
    return await fetchLumaEvents(period, 3600);
  } catch (err) {
    console.error(`[home] Luma ${period} events unavailable`, err);
    return null;
  }
}

// Luma gives UTC instants; schema.org readers prefer the local Seoul offset.
function seoulIso(iso: string) {
  const t = new Date(iso).getTime();
  if (Number.isNaN(t)) return iso;
  return new Date(t + 9 * 3600_000).toISOString().replace(/\.\d{3}Z$/, "+09:00");
}

// "Venue, 19 World Cup buk-ro 6-gil, Mapo-gu, Seoul, South Korea" -> "19 World Cup buk-ro 6-gil, Mapo-gu"
function streetAddress(e: PastEvent) {
  const parts = (e.address ?? "").split(",").map((p) => p.trim()).filter(Boolean);
  if (parts[0] === e.location) parts.shift();
  const street = parts
    .filter((p) => !/^(seoul|south korea|korea)$/i.test(p) && !/^https?:\/\//.test(p))
    .join(", ");
  return street || undefined;
}

// Some Luma venues are only a link (hidden address) or end with a map link.
function venueName(e: PastEvent) {
  return e.location?.replace(/https?:\/\/\S+/g, "").trim() || "Seoul";
}

function eventJsonLd(e: PastEvent) {
  const street = streetAddress(e);
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.name,
    startDate: seoulIso(e.startAt),
    ...(e.endAt ? { endDate: seoulIso(e.endAt) } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: e.cancelled ? "https://schema.org/EventCancelled" : "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: venueName(e),
      address: {
        "@type": "PostalAddress",
        ...(street ? { streetAddress: street } : {}),
        addressLocality: "Seoul",
        addressCountry: "KR",
      },
    },
    image: [e.coverUrl ?? `${SITE}/opengraph-image`],
    url: e.url,
    organizer: { "@type": "Organization", "@id": `${SITE}/#organization`, name: "Koreans Next Door", url: SITE },
    // Signing up on Luma is free; the calendar feed carries no ticket prices.
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: 0,
      priceCurrency: "KRW",
      availability: "https://schema.org/InStock",
      url: e.url,
    },
  };
}

export default async function Page({ params }: PageProps<"/[locale]">) {
  await resolvePageLocale(params, PATH);
  const [upcoming, past] = await Promise.all([loadEvents("future"), loadEvents("past")]);
  return (
    <>
      {upcoming && upcoming.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(upcoming.map(eventJsonLd)).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <HomeContent upcoming={upcoming} past={past} showWrapped={wrappedIsOn()} />
    </>
  );
}
