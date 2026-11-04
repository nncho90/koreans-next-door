import { ogCard } from "@/lib/ogCard";

export const alt = "What Changed for Foreigners in Korea | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return ogCard({ pill: "WHAT CHANGED", line1: "Rule changes,", line2: "year by year", sub: "Visa, tax, insurance and housing rules that changed for foreigners in Korea." });
}
