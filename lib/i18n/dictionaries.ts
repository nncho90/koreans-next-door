import type { Dictionary, Locale } from "./types";
import { en } from "./en";
import { ko } from "./ko";
import { ja } from "./ja";
import { zhCN } from "./zh-CN";
import { zhTW } from "./zh-TW";
import { pt } from "./pt";
import { es } from "./es";

// Imported by the server layout only; the client receives just the one
// dictionary for the current locale as a prop.
const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  ko,
  ja,
  "zh-CN": zhCN,
  "zh-TW": zhTW,
  pt,
  es,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale] ?? en;
}
