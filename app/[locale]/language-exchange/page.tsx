import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import { jsonLd, faqPageJsonLd } from "@/lib/jsonLd";
import { PAGE_DATES } from "@/lib/pageDates";
import { breadcrumbJsonLd, pageMetadata, resolvePageLocale } from "@/lib/i18n/seo";

const PATH = "/language-exchange";
const PAGE_URL = "https://koreansnextdoor.com/language-exchange";
const ORGANIZATION_ID = "https://koreansnextdoor.com/#organization";
const LUMA_URL = "https://lu.ma/koreansnextdoor";
const KAKAO_URL = "https://open.kakao.com/o/gWb1KOci";
const INSTAGRAM_URL = "https://www.instagram.com/koreansnextdoor/";

const DESCRIPTION =
  "KND Language Exchange is a monthly English and Korean conversation meetup in Seoul, usually at Sigwang Church's Sinchon campus near Sinchon Station. ₩7,000 on site, beginners welcome.";

const META: Metadata = {
  title: "KND Language Exchange | English & Korean Meetup in Sinchon, Seoul",
  description: DESCRIPTION,
  keywords: [
    "language exchange Seoul",
    "language exchange Sinchon",
    "English Korean language exchange",
    "신촌 언어교환",
    "코넥도 언어교환",
    "KND language exchange",
    "meet Korean people in Seoul",
    "Korean conversation practice Seoul",
  ],
  openGraph: {
    title: "KND Language Exchange | English & Korean Meetup in Sinchon, Seoul",
    description: DESCRIPTION,
    url: PAGE_URL,
  },
  alternates: { canonical: PAGE_URL },
};

interface Copy {
  pill: string;
  h1: string;
  lead: string;
  definitionHeading: string;
  definition: string;
  factsHeading: string;
  facts: { label: string; value: string }[];
  factsFootnote: string;
  whatHeading: string;
  whatIntro: string;
  what: string[];
  tablesHeading: string;
  tables: string[];
  whoHeading: string;
  who: string[];
  faithHeading: string;
  faith: string[];
  signupHeading: string;
  signup: string;
  faqHeading: string;
  faqs: { q: string; a: string }[];
  navHome: string;
  navLanguageExchange: string;
}

const LINK_CLASS =
  "font-medium text-zinc-900 underline decoration-[#ffd966] decoration-2 underline-offset-4 hover:decoration-zinc-900";

const COPY: Record<"en" | "ko", Copy> = {
  en: {
    pill: "Language exchange",
    h1: "KND Language Exchange",
    lead:
      "English and Korean conversation in Sinchon, Seoul. Once a month a few dozen people sit down at tables and talk for two hours.",
    definitionHeading: "What it is",
    definition:
      "KND Language Exchange is the monthly conversation meetup of Koreans Next Door (KND, 코넥도), a community for internationals in Seoul. Koreans and internationals practice English and Korean at the same tables, usually at Sigwang Church's Sinchon campus in Mapo-gu, a few minutes from Sinchon Station.",
    factsHeading: "At a glance",
    facts: [
      { label: "When", value: "Usually the last Saturday of the month, 16:00 to 18:00" },
      { label: "Where", value: "시광교회 신촌캠퍼스, 30 Sinchon-ro 16-gil, Mapo-gu, Seoul, near Sinchon Station. Some months at Weave Suites Sunyu Parkside in Yeongdeungpo-gu." },
      { label: "Fee", value: "₩7,000, paid on site by cash or bank transfer. Light drinks and snacks are included." },
      { label: "Language", value: "English and Korean. No level required in either." },
      { label: "Sign-up", value: "On Luma, when the next date goes up" },
    ],
    factsFootnote:
      "Dates move around holidays, so the Luma event page is the current answer for the next meetup. If the month has no event up yet, it has not been announced.",
    whatHeading: "What happens",
    whatIntro:
      "The two hours follow a loose program, and you can take part in as much or as little of it as you like:",
    what: [
      "An icebreaker so nobody is standing alone",
      "Short culture presentations from members, 3 minutes each, prepared in advance",
      "Topic tables, where each table takes one subject and talks it through in both languages",
      "Team games, then free conversation until the room empties",
    ],
    tablesHeading: "Pick your table",
    tables: [
      "한국어 전용, Korean only, for people practicing Korean",
      "한국어 & 영어, mixed tables in both languages, the usual choice",
      "English only, for people practicing English",
    ],
    whoHeading: "Who comes",
    who: [
      "People who just moved to Seoul and know nobody yet",
      "Students and workers who want to keep up both languages",
      "Koreans from the KND host team and from the wider group",
      "Regulars who have been coming since the first meetup",
    ],
    faithHeading: "Is it religious?",
    faith: [
      "No. Koreans Next Door started with friends from Sigwang Church in Seoul, and our events are open to people of any faith or none. Nobody will try to sign you up for anything, and there is no membership or commitment.",
    ],
    signupHeading: "How to join",
    signup:
      "The next date is posted on Luma, and the KakaoTalk open chat is where people ask what to expect. Come once and see whether it fits. Signing up costs nothing extra beyond the ₩7,000 at the door.",
    faqHeading: "Common questions",
    faqs: [
      {
        q: "How much is the KND Language Exchange?",
        a: "₩7,000, paid on site by cash or bank transfer. Light drinks and snacks are included, and there is no membership fee.",
      },
      {
        q: "Do I need to speak Korean to join?",
        a: "No. Tables are grouped by language: Korean only, Korean and English together, and English only. Beginners are welcome at every table, and the hosts will help you find the right one.",
      },
      {
        q: "Where is it held?",
        a: "Usually at 시광교회 신촌캠퍼스 in Mapo-gu, Seoul, near Sinchon Station. Some months it moves to Weave Suites Sunyu Parkside in Yeongdeungpo-gu, so check the venue on the Luma event page before you go.",
      },
      {
        q: "When is the next language exchange in Seoul?",
        a: "KND runs it about once a month, usually on the last Saturday from 16:00 to 18:00. The exact next date and venue are on the Koreans Next Door Luma calendar.",
      },
      {
        q: "Is Koreans Next Door a religious group?",
        a: "Koreans Next Door is a community hospitality group started by friends from Sigwang Church. Events are open to people of every faith and background, and nobody will try to convert or sign you up for anything.",
      },
    ],
    navHome: "Home",
    navLanguageExchange: "Language exchange",
  },
  ko: {
    pill: "언어교환",
    h1: "코넥도 언어교환",
    lead:
      "신촌에서 영어와 한국어로 이야기하는 모임입니다. 한 달에 한 번, 서른 명 남짓이 테이블에 앉아 두 시간 동안 대화해요.",
    definitionHeading: "한 줄 정의",
    definition:
      "코넥도 언어교환은 서울에서 외국인과 함께하는 커뮤니티 코넥도(Koreans Next Door, KND)의 월간 언어교환 모임입니다. 한국인과 외국인이 같은 테이블에서 영어와 한국어를 함께 연습하고, 보통 신촌역에서 가까운 마포구 시광교회 신촌캠퍼스에서 만나요.",
    factsHeading: "한눈에 보기",
    facts: [
      { label: "언제", value: "보통 매월 마지막 주 토요일 오후 4시부터 6시까지" },
      { label: "어디서", value: "시광교회 신촌캠퍼스, 서울 마포구 신촌로16길 30 (신촌역 근처). 어떤 달은 영등포구 위브스위트 선유도 파크사이드에서 열려요." },
      { label: "참가비", value: "7,000원, 현장에서 현금 또는 계좌이체로 결제해요. 간단한 음료와 간식이 포함돼요." },
      { label: "언어", value: "영어와 한국어. 두 언어 모두 실력 상관없어요." },
      { label: "신청", value: "다음 일정이 올라오면 루마에서 신청해요" },
    ],
    factsFootnote:
      "연휴나 일정에 따라 날짜가 바뀌니, 다음 모임은 루마 이벤트 페이지에서 확인해 주세요. 그 달 이벤트가 아직 없으면 아직 공지되지 않은 거예요.",
    whatHeading: "무엇을 하나요",
    whatIntro: "두 시간은 이런 순서로 흘러가고, 원하는 만큼만 참여해도 괜찮아요.",
    what: [
      "어색하지 않게 시작하는 아이스브레이킹",
      "멤버들이 준비해 온 3분 문화 발표",
      "주제별 테이블에서 두 언어로 이야기 나누기",
      "팀 게임, 그리고 끝날 때까지 자유 대화",
    ],
    tablesHeading: "테이블 선택",
    tables: [
      "한국어 전용, 한국어를 연습하는 분들을 위한 테이블",
      "한국어 & 영어, 두 언어를 섞어 쓰는 기본 테이블",
      "영어 전용, 영어를 연습하는 분들을 위한 테이블",
    ],
    whoHeading: "누가 오나요",
    who: [
      "서울에 막 와서 아는 사람이 없는 분들",
      "두 언어를 계속 쓰고 싶은 학생과 직장인",
      "코넥도 운영진과 꾸준히 오는 한국인 멤버들",
      "첫 모임부터 함께한 단골들",
    ],
    faithHeading: "종교 모임인가요?",
    faith: [
      "아니에요. 코넥도는 서울 시광교회에서 만난 친구들이 시작한 모임이고, 모든 신앙과 배경의 사람에게 열려 있어요. 가입을 권하거나 무언가를 요구하지 않고, 회원비도 없어요.",
    ],
    signupHeading: "참여하는 방법",
    signup:
      "다음 일정은 루마에 올라가고, 궁금한 건 카카오톡 오픈채팅에서 물어보세요. 현장에서 내는 7,000원 말고는 따로 드는 비용이 없어요. 한 번 와서 맞는지 봐 주세요.",
    faqHeading: "자주 묻는 질문",
    faqs: [
      {
        q: "코넥도 언어교환 참가비는 얼마인가요?",
        a: "7,000원이고 현장에서 현금 또는 계좌이체로 내요. 간단한 음료와 간식이 포함되고, 회원비는 없어요.",
      },
      {
        q: "한국어를 못해도 참여할 수 있나요?",
        a: "네. 테이블이 한국어 전용, 한국어와 영어 혼합, 영어 전용으로 나뉘어 있어요. 처음 오는 분들도 어느 테이블이든 괜찮고, 운영진이 맞는 자리를 안내해 드려요.",
      },
      {
        q: "장소는 어디인가요?",
        a: "보통 서울 마포구 시광교회 신촌캠퍼스이고, 신촌역에서 가까워요. 어떤 달은 영등포구 위브스위트 선유도 파크사이드로 옮겨서 열리니, 오시기 전에 루마 이벤트 페이지에서 장소를 확인해 주세요.",
      },
      {
        q: "다음 언어교환은 언제인가요?",
        a: "한 달에 한 번, 보통 마지막 주 토요일 오후 4시부터 6시까지 열어요. 정확한 다음 날짜와 장소는 코넥도 루마 캘린더에 올라와요.",
      },
      {
        q: "코넥도는 종교 단체인가요?",
        a: "코넥도는 시광교회에서 만난 친구들이 시작한 이웃 커뮤니티예요. 모든 신앙과 배경의 사람에게 열려 있고, 신앙을 권하거나 가입을 요구하지 않아요.",
      },
    ],
    navHome: "홈",
    navLanguageExchange: "언어교환",
  },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/language-exchange">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function LanguageExchangePage({ params }: PageProps<"/[locale]/language-exchange">) {
  const locale = await resolvePageLocale(params, PATH);
  const c = locale === "ko" ? COPY.ko : COPY.en;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "WebPage",
          "@id": PAGE_URL,
          url: PAGE_URL,
          name: c.h1,
          description: c.definition,
          inLanguage: locale === "ko" ? "ko" : "en",
          isPartOf: { "@id": "https://koreansnextdoor.com/#website" },
          about: { "@id": ORGANIZATION_ID },
          dateModified: PAGE_DATES[PATH],
        })}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLd({
          "@type": "EventSeries",
          name: "KND Language Exchange (코넥도 언어교환)",
          alternateName: ["코넥도 언어교환 모임", "Koreans Next Door Language Exchange", "신촌 언어교환"],
          description: c.definition,
          url: PAGE_URL,
          inLanguage: ["en", "ko"],
          eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
          eventStatus: "https://schema.org/EventScheduled",
          organizer: { "@id": ORGANIZATION_ID },
          location: {
            "@type": "Place",
            name: "시광교회 신촌캠퍼스",
            address: {
              "@type": "PostalAddress",
              streetAddress: "30 Sinchon-ro 16-gil",
              addressLocality: "Seoul",
              addressRegion: "Mapo-gu",
              addressCountry: "KR",
            },
          },
          eventSchedule: {
            "@type": "Schedule",
            byDay: "https://schema.org/Saturday",
            startTime: "16:00",
            endTime: "18:00",
            scheduleTimezone: "Asia/Seoul",
          },
          offers: {
            "@type": "Offer",
            price: 7000,
            priceCurrency: "KRW",
            availability: "https://schema.org/InStock",
            url: LUMA_URL,
          },
          isAccessibleForFree: false,
        })}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={faqPageJsonLd(c.faqs)} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: PATH, name: c.navLanguageExchange }])}
      />
      <SharedNavbar />
      <main>
        <section className="bg-white px-6 pt-40 pb-12 md:px-10">
          <div className="mx-auto max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">{c.pill}</p>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-950 md:text-7xl">{c.h1}</h1>
            <p className="mt-6 max-w-xl text-lg text-zinc-500 text-pretty">{c.lead}</p>
          </div>
        </section>

        <section className="bg-white px-6 pb-24 md:px-10">
          <div className="mx-auto max-w-3xl space-y-14 text-base leading-relaxed text-zinc-600 md:text-lg [&_p]:text-pretty">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.definitionHeading}</h2>
              <p>{c.definition}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.factsHeading}</h2>
              <dl className="divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
                {c.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <dt className="text-sm font-semibold uppercase tracking-widest text-[#c9a800]">{fact.label}</dt>
                    <dd className="text-zinc-700">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-sm text-zinc-500">{c.factsFootnote}</p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.whatHeading}</h2>
              <p>{c.whatIntro}</p>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c9a800]">
                {c.what.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.tablesHeading}</h2>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c9a800]">
                {c.tables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.whoHeading}</h2>
              <ul className="list-disc space-y-2 pl-6 marker:text-[#c9a800]">
                {c.who.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.faithHeading}</h2>
              {c.faith.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <p>
                <Link href="/about" className={LINK_CLASS}>
                  {locale === "ko" ? "코넥도 소개" : "About Koreans Next Door"}
                </Link>
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.signupHeading}</h2>
              <p>
                {c.signup}{" "}
                <a href={LUMA_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  Luma
                </a>
                {" · "}
                <a href={KAKAO_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  KakaoTalk
                </a>
                {" · "}
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  Instagram
                </a>
              </p>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{c.faqHeading}</h2>
              <div className="space-y-6">
                {c.faqs.map((faq) => (
                  <div key={faq.q} className="space-y-2">
                    <h3 className="text-lg font-semibold text-zinc-950">{faq.q}</h3>
                    <p>{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}
