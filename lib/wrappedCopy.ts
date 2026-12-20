import type { Locale } from "./i18n/types";

/**
 * KND Wrapped 2026 takes over the first screen of the home page until the end
 * of January 2027, Seoul time. The home page rebuilds hourly, so it drops off
 * by itself within about an hour of WRAPPED_ENDS. After that, this file,
 * components/home/WrappedHero.tsx and public/wrapped/ can be deleted.
 */
const WRAPPED_ENDS = Date.parse("2027-02-01T00:00:00+09:00");

export const WRAPPED_URL = "https://wrapped.koreansnextdoor.com/";

export function wrappedIsOn() {
  return Date.now() < WRAPPED_ENDS;
}

// Same totals as the Wrapped page itself (data/facts.json and build.py there).
export const WRAPPED_STATS = { events: "120+", people: "362", countries: "34" };

type WrappedCopy = {
  kicker: string;
  lead: string;
  open: string;
  newHere: string;
  events: string;
  people: string;
  countries: string;
};

export const WRAPPED_COPY: Record<Locale, WrappedCopy> = {
  en: {
    kicker: "Our 2026 together",
    lead: "The dinners, the hikes, the language exchanges, and everyone who came.",
    open: "Open KND Wrapped",
    newHere: "New here? Meet KND",
    events: "get-togethers",
    people: "people",
    countries: "countries",
  },
  ko: {
    kicker: "우리가 함께한 2026년",
    lead: "같이 먹고, 걷고, 이야기 나눈 한 해를 모아 봤어요.",
    open: "KND Wrapped 보기",
    newHere: "KND가 처음이세요?",
    events: "번의 모임",
    people: "명의 이웃",
    countries: "개 나라",
  },
  ja: {
    kicker: "みんなで過ごした2026年",
    lead: "ごはん、ハイキング、言語交換。一年の思い出をまとめました。",
    open: "KND Wrappedを見る",
    newHere: "KNDがはじめての方へ",
    events: "回の集まり",
    people: "人の参加者",
    countries: "か国",
  },
  "zh-CN": {
    kicker: "我们一起走过的2026年",
    lead: "聚餐、爬山、语言交换，还有每一位来过的朋友。",
    open: "打开 KND Wrapped",
    newHere: "第一次来？认识一下 KND",
    events: "次聚会",
    people: "位朋友",
    countries: "个国家",
  },
  "zh-TW": {
    kicker: "我們一起走過的2026年",
    lead: "聚餐、爬山、語言交換，還有每一位來過的朋友。",
    open: "打開 KND Wrapped",
    newHere: "第一次來？認識一下 KND",
    events: "次聚會",
    people: "位朋友",
    countries: "個國家",
  },
  pt: {
    kicker: "Nosso 2026 juntos",
    lead: "Os jantares, as trilhas, os intercâmbios de idiomas e todo mundo que veio.",
    open: "Abrir o KND Wrapped",
    newHere: "Novo por aqui? Conheça a KND",
    events: "encontros",
    people: "pessoas",
    countries: "países",
  },
  es: {
    kicker: "Nuestro 2026 juntos",
    lead: "Las cenas, las caminatas, los intercambios de idiomas y todos los que vinieron.",
    open: "Abrir KND Wrapped",
    newHere: "¿Primera vez aquí? Conoce KND",
    events: "encuentros",
    people: "personas",
    countries: "países",
  },
};
