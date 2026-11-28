import { ogCard } from "@/lib/ogCard";
import { LOCALES } from "@/lib/i18n/routing";

export const alt = "Seoul Vegan Map | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once per locale at deploy time instead of drawn on every request.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OGImage() {
  return ogCard({ pill: "VEGAN MAP", line1: "Eat vegan", line2: "in Seoul", sub: "Restaurants, cafes and bakeries across the city, picked by locals." });
}
