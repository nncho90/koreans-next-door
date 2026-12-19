import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { Locale } from "./types";
import { getDictionary } from "./dictionaries";
import { loc } from "./guideLocale";
import { guideGroups } from "@/lib/guideData";
import { addressToolCopy } from "@/lib/addressToolCopy";
import {
  DEFAULT_LOCALE,
  HTML_LANG,
  OG_LOCALE,
  SITE_URL,
  hasLocaleVersion,
  isIndexedLocale,
  isLocale,
  localeUrl,
  pageAlternates,
} from "./routing";

/**
 * Server helpers for pages under app/[locale]/.
 *
 * A page calls resolvePageLocale(params, path) first: it 404s locales the
 * page does not have (see ROUTE_LOCALES in ./routing). Then pageMetadata()
 * gives it a self canonical, hreflang for every locale it has plus
 * x-default, and a localized title and description where one exists.
 */

export async function resolvePageLocale(params: Promise<{ locale: string }>, path: string): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale) || !hasLocaleVersion(path, locale)) notFound();
  return locale;
}

const SITE_TAG: Record<Locale, string> = {
  en: "Seoul Expat Community",
  ko: "서울 외국인 커뮤니티",
  ja: "ソウルの外国人コミュニティ",
  "zh-CN": "首尔外国人社区",
  "zh-TW": "首爾外國人社區",
  pt: "Comunidade de estrangeiros em Seul",
  es: "Comunidad de extranjeros en Seúl",
};

/** Localized title + description built from strings the site already ships. */
function localizedCopy(path: string, locale: Locale): { title?: string; absoluteTitle?: string; description?: string } {
  const t = getDictionary(locale);
  const gs = t.guideSection;
  switch (path) {
    case "/":
      return { absoluteTitle: `Koreans Next Door | ${SITE_TAG[locale]}`, description: t.hero.tagline };
    case "/language-exchange":
      return locale === "ko"
        ? {
            absoluteTitle: "코넥도 언어교환 | 신촌 영어·한국어 언어교환 모임",
            description:
              "코넥도(Koreans Next Door)의 월간 언어교환 모임. 보통 마지막 주 토요일 오후 4시부터 6시까지, 신촌역 근처 시광교회 신촌캠퍼스에서 만나요. 참가비 7,000원, 초급도 환영합니다.",
          }
        : {};
    case "/guide":
      return { title: `${gs.label}: ${gs.heading}`, description: gs.descHub };
    case "/tools":
      return { title: gs.toolsHubLabel, description: gs.toolsHubDesc };
    case "/tools/phrasebook":
      return { title: gs.toolPhrasebookLabel, description: gs.toolPhrasebookDesc };
    case "/tools/address": {
      const c = addressToolCopy(locale);
      return { title: c.title, description: c.description };
    }
    case "/tools/forms":
      return { title: gs.toolFormDecoderLabel, description: gs.toolFormDecoderDesc };
  }
  if (path === "/chat" && locale === "ko") {
    return {
      title: "카카오톡 오픈채팅 안내",
      description:
        "Koreans Next Door 카카오톡 오픈채팅 안내예요. 들어오면 자기소개부터 남기고, 무엇을 공유해도 되는지와 누구에게 물어보면 되는지 확인하세요.",
    };
  }
  const group = guideGroups.find((g) => g.href === path);
  if (group) {
    const record = group as unknown as Record<string, unknown>;
    return {
      title: `${loc(record, "label", locale)} | ${gs.label}`,
      description: loc(record, "desc", locale),
    };
  }
  return {};
}

/**
 * Metadata for one locale of a page. `base` is the page's English metadata;
 * for other locales the title and description are swapped for translations
 * when the site has them, and English keywords are dropped.
 */
export function pageMetadata(path: string, locale: Locale, base: Metadata): Metadata {
  const alternates = pageAlternates(path, locale);
  const url = localeUrl(path, locale);
  const baseOg = (base.openGraph ?? {}) as NonNullable<Metadata["openGraph"]>;

  if (locale === DEFAULT_LOCALE) {
    return {
      ...base,
      openGraph: { ...baseOg, url, locale: OG_LOCALE.en },
      alternates,
    };
  }

  const copy = localizedCopy(path, locale);
  // Partly translated pages are served for visitors but kept out of the index
  // and out of the hreflang cluster.
  const indexed = isIndexedLocale(path, locale);
  const title = copy.absoluteTitle ? { absolute: copy.absoluteTitle } : copy.title ?? base.title;
  const ogTitle = copy.absoluteTitle ?? (copy.title ? `${copy.title} | Koreans Next Door` : baseOg.title);
  const description = copy.description ?? base.description;

  return {
    ...base,
    title,
    description,
    keywords: undefined,
    openGraph: {
      ...baseOg,
      title: ogTitle,
      description: copy.description ?? baseOg.description,
      url,
      locale: OG_LOCALE[locale],
    },
    alternates: indexed ? alternates : undefined,
    ...(indexed ? {} : { robots: { index: false, follow: true } }),
  };
}

/** Localized name for the "Home" and "Seoul Guide" breadcrumb steps. */
const HOME_LABEL: Record<Locale, string> = {
  en: "Home",
  ko: "홈",
  ja: "ホーム",
  "zh-CN": "首页",
  "zh-TW": "首頁",
  pt: "Início",
  es: "Inicio",
};

/** Name of a page in a locale: its localized label when the site has one, else the English name. */
function crumbName(path: string, locale: Locale, englishName: string): string {
  if (locale === DEFAULT_LOCALE || !hasLocaleVersion(path, locale)) return englishName;
  const copy = localizedCopy(path, locale);
  if (path === "/guide") return getDictionary(locale).guideSection.label;
  if (path === "/tools/address") return getDictionary(locale).guideSection.toolAddressLabel;
  return guideLabel(path, locale) ?? copy.title ?? englishName;
}

/**
 * BreadcrumbList JSON-LD with locale URLs. Pass the trail after Home with
 * English names; they are swapped for localized labels where they exist.
 */
export function breadcrumbJsonLd(locale: Locale, trail: { path: string; name: string }[]) {
  const items = [
    { path: "/", name: HOME_LABEL[locale] },
    ...trail.map((c) => ({ path: c.path, name: crumbName(c.path, locale, c.name) })),
  ];
  return {
    __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: localeUrl(item.path, hasLocaleVersion(item.path, locale) ? locale : DEFAULT_LOCALE),
      })),
    }),
  };
}

/** Localized pillar label from lib/guideData (falls back to English). */
export function guideLabel(path: string, locale: Locale): string | undefined {
  const group = guideGroups.find((g) => g.href === path);
  return group ? loc(group as unknown as Record<string, unknown>, "label", locale) : undefined;
}

/** Article headline: the English one, or the localized page title when there is one. */
export function localizedHeadline(path: string, locale: Locale, english: string): string {
  if (locale === DEFAULT_LOCALE) return english;
  const copy = localizedCopy(path, locale);
  return copy.absoluteTitle ?? copy.title ?? english;
}

export { HTML_LANG, SITE_URL, localeUrl };
