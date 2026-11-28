import { ogCard } from "@/lib/ogCard";
import { LOCALES } from "@/lib/i18n/routing";

export const alt = "About Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once per locale at deploy time instead of drawn on every request.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OGImage() {
  return ogCard({ pill: "ABOUT US", line1: "Friends in Seoul,", line2: "neighbors to you", sub: "A community hospitality group started by friends from Sigwang Church." });
}
