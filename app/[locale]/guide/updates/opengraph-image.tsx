import { ogCard } from "@/lib/ogCard";
import { LOCALES } from "@/lib/i18n/routing";

export const alt = "What Changed for Foreigners in Korea | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once per locale at deploy time instead of drawn on every request.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OGImage() {
  return ogCard({ pill: "WHAT CHANGED", line1: "Rule changes,", line2: "year by year", sub: "Visa, tax, insurance and housing rules that changed for foreigners in Korea." });
}
