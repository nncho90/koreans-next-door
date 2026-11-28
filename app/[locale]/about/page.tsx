import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import { jsonLd } from "@/lib/jsonLd";
import { PAGE_DATES } from "@/lib/pageDates";
import { resolvePageLocale, pageMetadata } from "@/lib/i18n/seo";

const PATH = "/about";

const PAGE_URL = "https://koreansnextdoor.com/about";
const DESCRIPTION =
  "About Koreans Next Door: a hospitality group of friends in Seoul who host dinners, game nights and holiday parties for internationals living in Korea.";

const INSTAGRAM_URL = "https://www.instagram.com/koreansnextdoor/";
const KAKAO_URL = "https://open.kakao.com/o/gWb1KOci";
const LUMA_URL = "https://lu.ma/koreansnextdoor";

const META: Metadata = {
  title: "About Us",
  description: DESCRIPTION,
  openGraph: {
    title: "About Us | Koreans Next Door",
    description: DESCRIPTION,
    url: PAGE_URL,
  },
  alternates: { canonical: PAGE_URL },
};

const REGULARS = [
  "Monday night dinners somewhere in the city, every week",
  "Saturday Game Night on the last Saturday of the month, where Korean and English both get practiced",
  "A monthly language exchange in Sinchon, where Koreans and internationals talk in both languages",
  "Wednesday afternoon study sessions",
  "Pickleball on a rented indoor court, and board game cafe nights",
  "A night hike up Gwanaksan (관악산), with Seoul lit up below",
];

const linkClass = "font-medium text-zinc-900 underline decoration-[#ffd966] decoration-2 underline-offset-4 hover:decoration-zinc-900";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  await resolvePageLocale(params, PATH);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "AboutPage",
          name: "About Koreans Next Door",
          url: PAGE_URL,
          description: DESCRIPTION,
          inLanguage: "en",
          dateModified: PAGE_DATES["/about"],
          mainEntity: { "@id": "https://koreansnextdoor.com/#organization" },
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://koreansnextdoor.com" },
            { "@type": "ListItem", position: 2, name: "About", item: PAGE_URL },
          ],
        })}
      />
      <SharedNavbar />
      <main>
        <section className="bg-white px-6 pt-40 pb-12 md:px-10">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">About us</p>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-950 md:text-7xl">
              About Koreans Next Door
            </h1>
            <p className="mt-6 max-w-xl text-lg text-zinc-500 text-pretty">
              We are a group of friends in Seoul who host dinners, game nights and holiday parties for
              internationals living here.
            </p>
            <p className="mt-4 max-w-xl text-lg text-zinc-500 text-pretty">
              Koreans Next Door, known as KND or 코넥도, is a community for internationals in Seoul, open to
              people of every faith and background.
            </p>
          </div>
        </section>

        <section className="bg-white px-6 pb-24 md:px-10">
          <div className="mx-auto max-w-3xl space-y-14 text-base leading-relaxed text-zinc-600 md:text-lg [&_p]:text-pretty">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">Who we are</h2>
              <p>
                Koreans Next Door started with a few friends from Sigwang Church in Seoul. Several of us
                have lived abroad, and we remember arriving somewhere new without knowing anyone. We
                wanted to welcome people the way we wished someone had welcomed us.
              </p>
              <p>
                We are a loose group of locals rather than a formal organization, and there is no
                membership or fee. Our events are open to people of any faith or none, from any country
                and any walk of life. Nobody will try to sign you up for anything; we like having people
                over, and we are figuring it out together as we go.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">What we do</h2>
              <p>Most of what we do is small and happens often:</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c9a800]">
                {REGULARS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p>
                The monthly language exchange has its own page with the schedule, the fee and what
                happens on the day:{" "}
                <Link href="/language-exchange" className={linkClass}>
                  KND Language Exchange
                </Link>
                .
              </p>
              <p>
                A couple of times a year we do something bigger. For Seollal we made 떡국 (rice cake soup)
                and dumplings and played Yut Nori. On September 26, 2026 we hosted a Chuseok songpyeon
                party with Weave Suites Sunyu Parkside, and about 60 people came to shape rice cakes
                together.
              </p>
              <p>
                New events go up on{" "}
                <a href={LUMA_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Luma
                </a>{" "}
                and in our KakaoTalk open chat first. You can also see{" "}
                <Link href="/#events" className={linkClass}>
                  past events on the home page
                </Link>
                .
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">
                How the guides are written
              </h2>
              <p>
                The <Link href="/guide" className={linkClass}>Seoul guides</Link> on this site are written
                by locals and internationals who live in Seoul. They come from what we and our friends ran
                into while setting up our own lives here: getting an ARC, opening a bank account, signing a
                lease, finding a doctor who speaks English.
              </p>
              <p>
                Each guide shows the month it was last updated and points to the official source where
                one exists, such as HiKorea for immigration, the National Health Insurance Service, or the
                1345 immigration helpline. Rules in Korea change often, so check anything important with
                the office in charge before you act on it.
              </p>
              <p>
                If you spot something wrong or out of date, tell us on Instagram or in the KakaoTalk open
                chat and we will fix it.
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">Get in touch</h2>
              <p>
                The quickest way to reach us is the{" "}
                <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  KakaoTalk open chat
                </a>{" "}
                or a message on{" "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Instagram (@koreansnextdoor)
                </a>
                . Event sign-ups are on{" "}
                <a href={LUMA_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Luma
                </a>
                .
              </p>
            </div>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}
