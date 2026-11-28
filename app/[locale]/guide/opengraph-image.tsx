import { ogCard } from "@/lib/ogCard";
import { LOCALES } from "@/lib/i18n/routing";

export const alt = "Seoul Guide for Foreigners | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once per locale at deploy time instead of drawn on every request.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OGImage() {
  return ogCard({ pill: "SEOUL GUIDE", line1: "Living in", line2: "Seoul", sub: "Visas, housing, banking, healthcare and daily life, from people who live here." });
}
