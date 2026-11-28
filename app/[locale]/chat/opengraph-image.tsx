import { ogCard } from "@/lib/ogCard";
import { LOCALES } from "@/lib/i18n/routing";

export const alt = "KakaoTalk Group Chat | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Built once per locale at deploy time instead of drawn on every request.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default function OGImage() {
  return ogCard({ pill: "GROUP CHAT", line1: "Say hi,", line2: "neighbor", sub: "How our KakaoTalk open chat works and how to introduce yourself." });
}
