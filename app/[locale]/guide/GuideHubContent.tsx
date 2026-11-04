"use client";

import Link from "@/components/LocaleLink";
import { useLocale } from "@/lib/i18n";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import { guideGroups, guideCategories, getGuideLabel, getGuideDesc, getGuideCategoryLabel } from "@/lib/guideData";
import Icon, { type IconName } from "@/components/Icon";
import type { ArticleSummary } from "@/lib/articles";
import type { Locale } from "@/lib/i18n/types";

const NEW_GUIDES: Record<Locale, { label: string; changed: string; english: string }> = {
  en: { label: "New: in-depth guides", changed: "What changed in 2026", english: "" },
  ko: { label: "새로 나온 심층 가이드", changed: "2026년에 바뀐 것들", english: "영어로 작성" },
  ja: { label: "新着：詳しいガイド", changed: "2026年の変更点", english: "英語のみ" },
  "zh-CN": { label: "新增：深度指南", changed: "2026年的变化", english: "仅英文" },
  "zh-TW": { label: "新增：深度指南", changed: "2026年的變化", english: "僅英文" },
  pt: { label: "Novos guias detalhados", changed: "O que mudou em 2026", english: "em inglês" },
  es: { label: "Nuevas guías detalladas", changed: "Qué cambió en 2026", english: "en inglés" },
};

// Column counts chosen so items always fill complete rows (no zinc-200 slabs
// showing through the gap-px grid) at every breakpoint. Mobile base is always
// 2 columns for a compact, scannable layout.
function categoryGridClass(count: number): string {
  switch (count) {
    case 1: return "grid-cols-1";
    case 2: return "grid-cols-2";
    case 3: return "grid-cols-2 sm:grid-cols-3";
    default: return "grid-cols-2 lg:grid-cols-4";
  }
}

// True when a row would otherwise leave a trailing empty (grey) cell on the
// mobile 2-column grid, so we add one invisible white filler cell.
function needsMobileFiller(count: number): boolean {
  return count >= 2 && count % 2 === 1;
}

function GuideHubInner({ articles }: { articles: ArticleSummary[] }) {
  const { locale, t } = useLocale();
  const gs = t.guideSection;
  const ng = NEW_GUIDES[locale] ?? NEW_GUIDES.en;
  const changelog = articles.find((a) => a.href === "/guide/updates/2026");
  const guides = articles.filter((a) => a !== changelog);

  return (
    <>
      <SharedNavbar />
      <main>
        {/* Page header */}
        <section className="bg-white px-6 pt-40 pb-16 md:px-10">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">
              {gs.label}
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-950 md:text-7xl whitespace-pre-line">
              {gs.heading}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-zinc-500">{gs.descHub}</p>
          </div>
        </section>

        {/* Guide categories */}
        <section className="bg-white px-6 pb-16 md:px-10">
          <div className="mx-auto max-w-5xl space-y-10">
            {guideCategories.map((cat) => {
              const catGuides = guideGroups.filter((g) => g.category === cat.id);
              return (
                <div key={cat.id}>
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                    {getGuideCategoryLabel(cat, locale)}
                  </p>
                  <div className={`grid gap-px bg-zinc-200 ${categoryGridClass(catGuides.length)} rounded-2xl overflow-hidden`}>
                    {catGuides.map((g) => (
                      <Link
                        key={g.href}
                        href={g.href}
                        className="group flex flex-col bg-white p-4 transition-colors duration-200 hover:bg-zinc-50 sm:p-6"
                      >
                        <div className="mb-2 sm:mb-4"><Icon name={g.icon} size={44} /></div>
                        <h2 className="text-sm font-bold text-zinc-950 leading-snug sm:mb-1.5">
                          {getGuideLabel(g, locale)}
                        </h2>
                        <p className="mb-4 hidden flex-1 text-xs leading-relaxed text-zinc-500 sm:block">
                          {getGuideDesc(g, locale)}
                        </p>
                        <div className="hidden items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-[#c9a800] sm:flex">
                          {gs.open}
                          <span className="transition-transform group-hover:translate-x-0.5">→</span>
                        </div>
                      </Link>
                    ))}
                    {needsMobileFiller(catGuides.length) && (
                      <div className="bg-white sm:hidden" aria-hidden="true" />
                    )}
                  </div>
                </div>
              );
            })}

            {/* In-depth articles (English only) */}
            {guides.length > 0 && (
              <div>
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                    {ng.label}
                    {ng.english && <span className="ml-2 normal-case tracking-normal">({ng.english})</span>}
                  </p>
                  {changelog && (
                    <Link href={changelog.href} className="text-sm font-semibold text-zinc-950 underline decoration-[#ffd966] decoration-2 underline-offset-4 hover:decoration-[#c9a800]">
                      {ng.changed} →
                    </Link>
                  )}
                </div>
                <ul className="divide-y divide-zinc-200 overflow-hidden rounded-2xl border border-zinc-200">
                  {guides.map((a) => (
                    <li key={a.href}>
                      <Link href={a.href} className="group flex flex-col gap-1 bg-white px-5 py-4 transition-colors hover:bg-zinc-50 sm:flex-row sm:items-baseline sm:gap-4">
                        <span lang="en" className="text-sm font-bold text-zinc-950 sm:w-2/5 sm:shrink-0">{a.title}</span>
                        <span lang="en" className="text-pretty text-xs leading-relaxed text-zinc-500">{a.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tools row */}
            <div>
              <p className="mb-4 text-[11px] font-bold uppercase tracking-widest text-zinc-400">
                {t.navbar.tools}
              </p>
              <div className="grid gap-px bg-zinc-200 grid-cols-2 sm:grid-cols-3 rounded-2xl overflow-hidden">
                {[
                  { href: "/tools/address", icon: "house", label: gs.toolAddressLabel, desc: gs.toolAddressDesc },
                  { href: "/tools/phrasebook", icon: "chat", label: gs.toolPhrasebookLabel, desc: gs.toolPhrasebookDesc },
                  { href: "/tools/forms", icon: "document", label: gs.toolFormDecoderLabel, desc: gs.toolFormDecoderDesc },
                ].map((tool) => (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className="group flex flex-col bg-white p-4 transition-colors duration-200 hover:bg-zinc-50 sm:p-6"
                  >
                    <div className="mb-2 sm:mb-4"><Icon name={tool.icon as IconName} size={44} /></div>
                    <h2 className="text-sm font-bold text-zinc-950 sm:mb-1.5">{tool.label}</h2>
                    <p className="mb-4 hidden flex-1 text-xs leading-relaxed text-zinc-500 sm:block">{tool.desc}</p>
                    <div className="hidden items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-[#c9a800] sm:flex">
                      {gs.open}
                      <span className="transition-transform group-hover:translate-x-0.5">→</span>
                    </div>
                  </Link>
                ))}
                <div className="bg-white sm:hidden" aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}

export default function GuideHubContent({ articles }: { articles: ArticleSummary[] }) {
  return (
    <>
      <GuideHubInner articles={articles} />
    </>
  );
}
