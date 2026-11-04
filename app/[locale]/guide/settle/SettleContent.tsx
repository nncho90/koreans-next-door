"use client";

import { useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/types";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import FirstWeekChecklist from "@/components/guide/FirstWeekChecklist";
import BureaucracyWizard from "@/components/guide/BureaucracyWizard";
import SurvivalKit from "@/components/SurvivalKit";
import GuideFAQ from "@/components/guide/GuideFAQ";
import InDepthGuides from "@/components/guide/article/InDepthGuides";
import type { ArticleSummary } from "@/lib/articles";
import type { FAQItem } from "@/lib/faqData";
import { lastUpdatedLabel } from "@/lib/pageDates";

const STRINGS: Record<Locale, {
  label: string;
  h1: string;
  sub: string;
}> = {
  en: {
    label: "Settle in",
    h1: "Get the basics\nsorted first",
    sub: "ARC (외국인등록증), bank account, health insurance, essential apps. The stuff you actually need to handle first.",
  },
  ko: {
    label: "정착하기",
    h1: "첫 단추를\n잘 꿰어봐요",
    sub: "외국인등록증(ARC), 은행, 건강보험, 필수 앱. 처음에 해야 할 것들.",
  },
  ja: {
    label: "定住する",
    h1: "まず基本を\n整えよう",
    sub: "外国人登録証(외국인등록증/ARC)、銀行口座、健康保険、必須アプリ。最初にやるべきこと。",
  },
  "zh-CN": {
    label: "安家落户",
    h1: "先把基础\n打好",
    sub: "外国人登录证(외국인등록증/ARC)、银行账户、健康保险、必备应用。刚到首先要处理的事情。",
  },
  "zh-TW": {
    label: "安家落戶",
    h1: "先把基礎\n打好",
    sub: "外國人登錄證(외국인등록증/ARC)、銀行帳戶、健康保險、必備應用程式。剛到首先要處理的事情。",
  },
  pt: {
    label: "Instalar-se",
    h1: "Organize o\nessencial primeiro",
    sub: "Cartão de registro (외국인등록증/ARC), conta bancária, seguro saúde, apps essenciais. O que você precisa resolver logo de cara.",
  },
  es: {
    label: "Instalarse",
    h1: "Organiza lo\nbásico primero",
    sub: "Tarjeta de registro (외국인등록증/ARC), cuenta bancaria, seguro médico, apps esenciales. Lo que necesitas resolver desde el principio.",
  },
};

function SettleContent({ articles, faqs }: { articles: ArticleSummary[]; faqs: FAQItem[] }) {
  const { locale } = useLocale();
  const s = STRINGS[locale] ?? STRINGS.en;
  return (
    <>
      <SharedNavbar />
      <main>
        <section className="bg-zinc-950 px-6 pt-40 pb-16 md:px-10">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#ffd966]">
              {s.label}
            </p>
            <h1 className="text-5xl font-bold tracking-tight text-white md:text-7xl">
              {s.h1}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-zinc-400">
              {s.sub}
            </p>
            <p className="mt-4 text-xs text-zinc-500">
              {lastUpdatedLabel("/guide/settle", locale)}
            </p>
          </div>
        </section>
        <FirstWeekChecklist />
        <BureaucracyWizard />
        <SurvivalKit />
        <InDepthGuides articles={articles} locale={locale} />
        <GuideFAQ faqs={faqs} locale={locale} />
      </main>
      <SharedFooter />
    </>
  );
}

export default function SettlePage({ articles, faqs }: { articles: ArticleSummary[]; faqs: FAQItem[] }) {
  return (
    <>
      <SettleContent articles={articles} faqs={faqs} />
    </>
  );
}
