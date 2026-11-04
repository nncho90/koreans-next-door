import { ogCard } from "@/lib/ogCard";

export const runtime = "edge";
export const alt = "KakaoTalk Group Chat | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return ogCard({ pill: "GROUP CHAT", line1: "Say hi,", line2: "neighbor", sub: "How our KakaoTalk open chat works and how to introduce yourself." });
}
