"use client";

import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import { useLocale } from "@/lib/i18n";

const KAKAO_URL = "https://open.kakao.com/o/gWb1KOci";
const INSTAGRAM_URL = "https://www.instagram.com/koreansnextdoor/";
const LUMA_URL = "https://lu.ma/koreansnextdoor";

type Rule = {
  icon: string;
  title: string;
  note?: string;
  chipClass: string;
  items: string[];
};

type Copy = {
  kicker: string;
  heading: string;
  hello: string;
  lead: string;
  introHeading: string;
  introBody: string;
  prompts: { label: string; example: string }[];
  examplePrefix: string;
  exampleLabel: string;
  example: string;
  alsoLabel: string;
  alsoHeading: string;
  alsoBody: string;
  rulesIntro: string;
  rules: Rule[];
  newHereLabel: string;
  newHereBody: string;
  offLabel: string;
  offBody: string;
  stayConnected: string;
  kakao: string;
  luma: string;
  instagram: string;
};

const CHIP = {
  share: "bg-emerald-50 text-emerald-700",
  ask: "bg-amber-50 text-amber-700",
  no: "bg-red-50 text-red-600",
};

const EN: Copy = {
  kicker: "KND group chat",
  heading: "Welcome! Let’s get to know you",
  hello: "Hey neighbors :)",
  lead: "This chat only works if we actually know who’s in it. So before anything else, do one thing:",
  introHeading: "Introduce yourself",
  introBody:
    "Once you’re in, drop a quick hello. It’s the fastest way to go from stranger to neighbor. Four things to cover:",
  prompts: [
    {
      label: "Your name & where you're from",
      example: "Alex, originally from Toronto 🇨🇦",
    },
    {
      label: "How long you've been in Korea",
      example: "here about 3 months, teaching English in Mapo",
    },
    {
      label: "What you're into",
      example: "hiking, trying new restaurants, terrible at Korean but trying",
    },
    {
      label: "What you're hoping to find here",
      example: "language exchange partners and weekend hiking buddies",
    },
  ],
  examplePrefix: "e.g.",
  exampleLabel: "Example",
  example:
    "“Hi everyone! I’m Alex, from Toronto. I’ve been in Seoul about 3 months teaching English in Mapo. I love hiking and trying new restaurants, and my Korean is still pretty rough (열심히 배우는 중이에요 😅). Would love to meet people for language exchange and weekend hikes!”",
  alsoLabel: "Also good to know",
  alsoHeading: "Be loving. Use common sense.",
  alsoBody: "That’s genuinely the whole guideline. We’re a group of neighbors, not a company.",
  rulesIntro:
    "The one place we ask for a little more care is sharing and promotion. Chats get chaotic fast when everyone’s pitching something, so here’s the short version:",
  rules: [
    {
      icon: "✅",
      title: "Share freely",
      note: "No approval needed",
      chipClass: CHIP.share,
      items: [
        "Free community events, meetups, and resources helpful to foreigners in Korea",
        "Practical info: visa help, housing tips, hospitals with English service, etc.",
        "Things you have no personal business or financial stake in",
      ],
    },
    {
      icon: "💬",
      title: "Ask staff first",
      note: "DM any staff member before posting",
      chipClass: CHIP.ask,
      items: [
        "Anything you organize, host, sell, or benefit from (even if free, since free events are often a funnel to paid ones)",
        "Paid classes, services, products, or events",
        "Fundraisers or donation requests",
      ],
    },
    {
      icon: "🚫",
      title: "Not allowed",
      chipClass: CHIP.no,
      items: [
        "Religious, ideological, or political recruitment of any kind. KND welcomes all faiths and backgrounds, and our chat is not a place to recruit for any group, including our own church",
        "Multi-level marketing, crypto or investment schemes",
        "Repeated promotion. As a guideline: one approved promo per person per month",
      ],
    },
  ],
  newHereLabel: "New here?",
  newHereBody:
    "Join a couple of events before promoting anything, even something great, so we actually get to know you first.",
  offLabel: "If something’s off,",
  offBody:
    "a staff member will just message you privately, no shame, no drama. We assume good intentions; most people just don’t know the norms yet.",
  stayConnected: "Stay connected",
  kakao: "KakaoTalk chat",
  luma: "Luma events",
  instagram: "Instagram",
};

const KO: Copy = {
  kicker: "KND 채팅방",
  heading: "반가워요! 먼저 인사부터 나눠요",
  hello: "안녕하세요, 이웃 여러분 :)",
  lead: "누가 있는지 서로 알아야 편하게 이야기할 수 있는 방이에요. 그래서 들어오시면 이것부터 부탁드려요.",
  introHeading: "자기소개 남기기",
  introBody:
    "들어오셨으면 짧게 인사를 남겨 주세요. 낯선 사람에서 이웃이 되는 가장 빠른 길이에요. 이 네 가지만 적어 주시면 돼요.",
  prompts: [
    {
      label: "이름과 어디서 왔는지",
      example: "알렉스, 캐나다 토론토에서 왔어요 🇨🇦",
    },
    {
      label: "한국에서 지낸 기간 (한국 분이라면 사는 동네)",
      example: "온 지 3개월쯤 됐고, 마포에서 영어를 가르쳐요",
    },
    {
      label: "좋아하는 것",
      example: "등산, 새로운 맛집 찾아다니기. 한국어는 서툴지만 배우는 중",
    },
    {
      label: "여기서 찾고 싶은 것",
      example: "언어 교환 친구, 주말에 같이 등산할 사람",
    },
  ],
  examplePrefix: "예:",
  exampleLabel: "예시",
  example:
    "“안녕하세요! 저는 토론토에서 온 알렉스예요. 서울에 온 지 3개월쯤 됐고 마포에서 영어를 가르치고 있어요. 등산이랑 새로운 맛집 찾아다니는 걸 좋아해요. 한국어는 아직 서툴지만 열심히 배우는 중이에요 😅 언어 교환이나 주말 등산 같이 하실 분 만나고 싶어요!”",
  alsoLabel: "함께 알아두면 좋아요",
  alsoHeading: "사랑으로 대하고, 상식껏 행동해요.",
  alsoBody: "가이드라인은 정말 이게 전부예요. 이웃끼리 모인 방이니까요.",
  rulesIntro:
    "조금 더 신경 써 주셨으면 하는 건 공유와 홍보예요. 다들 뭔가를 홍보하기 시작하면 방이 금방 어수선해지거든요. 짧게 정리하면 이래요.",
  rules: [
    {
      icon: "✅",
      title: "자유롭게 공유해요",
      note: "허락 없이 올려도 돼요",
      chipClass: CHIP.share,
      items: [
        "한국에 사는 외국인에게 도움이 되는 무료 커뮤니티 행사, 모임, 자료",
        "실용 정보: 비자, 집 구하기 팁, 영어 진료가 되는 병원 등",
        "내 사업이나 금전적 이해관계와 상관없는 것",
      ],
    },
    {
      icon: "💬",
      title: "스태프에게 먼저 물어봐요",
      note: "올리기 전에 스태프 아무에게나 DM 주세요",
      chipClass: CHIP.ask,
      items: [
        "내가 주최하거나 판매하는 것, 내게 이득이 되는 것 (무료여도 해당돼요. 무료 행사가 유료 행사로 이어지는 경우가 많아서요)",
        "유료 수업, 서비스, 상품, 행사",
        "모금이나 후원 요청",
      ],
    },
    {
      icon: "🚫",
      title: "안 돼요",
      chipClass: CHIP.no,
      items: [
        "종교, 이념, 정치와 관련된 모집은 어떤 것도 안 돼요. KND는 모든 종교와 배경을 환영하고, 이 방은 어느 단체든 사람을 모으는 곳이 아니에요. 저희 교회도 마찬가지예요",
        "다단계, 코인, 투자 권유",
        "반복되는 홍보. 승인받은 홍보는 한 사람당 한 달에 한 번이 기준이에요",
      ],
    },
  ],
  newHereLabel: "처음 오셨나요?",
  newHereBody:
    "아무리 좋은 것이어도 홍보는 모임에 두어 번 나와 본 다음에 해 주세요. 먼저 서로 얼굴을 익히고 싶어요.",
  offLabel: "문제가 있어 보이면",
  offBody:
    "스태프가 따로 조용히 메시지를 드릴 거예요. 망신 줄 일도, 일을 키울 일도 없어요. 대부분은 아직 분위기를 몰라서 그런 거라고 생각해요.",
  stayConnected: "소식 받아보기",
  kakao: "카카오톡 오픈채팅",
  luma: "루마 이벤트",
  instagram: "인스타그램",
};

function Inner() {
  const { locale } = useLocale();
  const c = locale === "ko" ? KO : EN;
  return (
    <>
      <SharedNavbar />
      <main className="bg-[#fafaf8] pt-28">
        <section className="px-6 pb-16 md:px-12">
          <div className="mx-auto max-w-3xl">
            {/* Intro */}
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">
              {c.kicker}
            </p>
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-[#1a1a1a] md:text-5xl">
              {c.heading}
            </h1>
            <p className="mb-2 text-lg leading-relaxed text-gray-600">
              {c.hello}
            </p>
            <p className="mb-12 max-w-2xl text-lg leading-relaxed text-gray-600">
              {c.lead}
            </p>

            {/* PRIMARY: introduce yourself */}
            <div className="mb-16 rounded-2xl border-2 border-[#f5c842] bg-white p-8 shadow-sm md:p-10">
              <div className="mb-6 flex items-center gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fff4c2] text-2xl"
                  aria-hidden="true"
                >
                  👋
                </span>
                <h2 className="text-2xl font-bold text-[#1a1a1a] md:text-3xl">
                  {c.introHeading}
                </h2>
              </div>
              <p className="mb-6 text-base leading-relaxed text-gray-600">
                {c.introBody}
              </p>
              <ol className="mb-8 space-y-4">
                {c.prompts.map((prompt, i) => (
                  <li key={prompt.label} className="flex gap-4">
                    <span
                      className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#1a1a1a] text-sm font-bold text-white"
                      aria-hidden="true"
                    >
                      {i + 1}
                    </span>
                    <p className="text-base leading-relaxed text-[#1a1a1a]">
                      <span className="font-semibold">{prompt.label}</span>
                      <span className="text-gray-500">
                        {" "}
                        ({c.examplePrefix} {prompt.example})
                      </span>
                    </p>
                  </li>
                ))}
              </ol>
              <div className="rounded-xl bg-[#fafaf8] p-6">
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {c.exampleLabel}
                </p>
                <p
                  className={`text-base leading-relaxed text-gray-600 ${locale === "ko" ? "" : "italic"}`}
                >
                  {c.example}
                </p>
              </div>
            </div>

            {/* SECONDARY: guidelines, led with warmth not policy */}
            <div className="mb-8 border-t border-zinc-200 pt-10">
              <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                {c.alsoLabel}
              </p>
              <h2 className="mb-4 text-2xl font-bold text-[#1a1a1a]">
                {c.alsoHeading}
              </h2>
              <p className="max-w-2xl text-base leading-relaxed text-gray-500">
                {c.alsoBody}
              </p>
            </div>

            <div className="mb-8 rounded-xl bg-white p-6 shadow-sm md:p-8">
              <p className="mb-5 max-w-2xl text-sm leading-relaxed text-gray-500">
                {c.rulesIntro}
              </p>
              <div className="space-y-5">
                {c.rules.map((rule) => (
                  <div key={rule.title}>
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span
                        className={`flex h-7 w-7 items-center justify-center rounded-full text-sm ${rule.chipClass}`}
                        aria-hidden="true"
                      >
                        {rule.icon}
                      </span>
                      <h3 className="text-base font-bold text-[#1a1a1a]">
                        {rule.title}
                      </h3>
                      {rule.note && (
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-semibold text-zinc-500">
                          {rule.note}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-1.5 pl-1">
                      {rule.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2.5 text-sm leading-relaxed text-gray-600"
                        >
                          <span
                            className="mt-[0.5em] h-1 w-1 flex-shrink-0 rounded-full bg-[#f5c842]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16 space-y-3 text-sm leading-relaxed text-gray-500">
              <p>
                <span className="font-semibold text-[#1a1a1a]">
                  {c.newHereLabel}
                </span>{" "}
                {c.newHereBody}
              </p>
              <p>
                <span className="font-semibold text-[#1a1a1a]">
                  {c.offLabel}
                </span>{" "}
                {c.offBody}
              </p>
            </div>

            {/* Stay connected */}
            <div className="border-t border-zinc-200 pt-10 text-center">
              <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-zinc-400">
                {c.stayConnected}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={KAKAO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#ffd966] px-6 py-3 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-[#f5cd4a]"
                >
                  {c.kakao}
                </a>
                <a
                  href={LUMA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-zinc-50"
                >
                  {c.luma}
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-[#1a1a1a] transition-colors hover:bg-zinc-50"
                >
                  {c.instagram}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}

export default function ChatContent() {
  return (
    <>
      <Inner />
    </>
  );
}
