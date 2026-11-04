import Link from "@/components/LocaleLink";
import type { ArticleSummary } from "@/lib/articles";
import type { Locale } from "@/lib/i18n/types";

const HEADING: Record<Locale, string> = {
  en: "In-depth guides",
  ko: "심층 가이드",
  ja: "詳しいガイド",
  "zh-CN": "深度指南",
  "zh-TW": "深度指南",
  pt: "Guias detalhados",
  es: "Guías detalladas",
};

// Articles are written in English only; other locales say so next to the heading.
const ENGLISH_NOTE: Record<Locale, string> = {
  en: "",
  ko: "영어로 작성",
  ja: "英語のみ",
  "zh-CN": "仅英文",
  "zh-TW": "僅英文",
  pt: "em inglês",
  es: "en inglés",
};

const READ: Record<Locale, string> = {
  en: "Read",
  ko: "읽기",
  ja: "読む",
  "zh-CN": "阅读",
  "zh-TW": "閱讀",
  pt: "Ler",
  es: "Leer",
};

/** List of a pillar's articles, shown on the pillar page. Links always go to the English article. */
export default function InDepthGuides({ articles, locale }: { articles: ArticleSummary[]; locale: Locale }) {
  if (articles.length === 0) return null;
  return (
    <section id="in-depth" className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-2 text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{HEADING[locale]}</h2>
        {ENGLISH_NOTE[locale] && <p className="mb-6 text-sm text-zinc-400">{ENGLISH_NOTE[locale]}</p>}
        <div className={`grid gap-px overflow-hidden rounded-2xl bg-zinc-200 ${locale === "en" ? "mt-6" : ""} ${articles.length > 1 ? "md:grid-cols-2" : ""}`}>
          {articles.map((a) => (
            <Link key={a.href} href={a.href} className="group flex flex-col bg-white p-6 transition-colors hover:bg-zinc-50">
              <span lang="en" className="text-balance font-semibold leading-snug text-zinc-950">{a.title}</span>
              <span lang="en" className="mt-2 flex-1 text-pretty text-sm leading-relaxed text-zinc-500">{a.description}</span>
              <span className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-[#c9a800]">
                {READ[locale]} <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
              </span>
            </Link>
          ))}
          {articles.length > 1 && articles.length % 2 === 1 && <div className="hidden bg-white md:block" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
