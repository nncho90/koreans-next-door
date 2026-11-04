import { ogCard } from "@/lib/ogCard";

export const runtime = "edge";
export const alt = "About Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return ogCard({ pill: "ABOUT US", line1: "Friends in Seoul,", line2: "neighbors to you", sub: "A community hospitality group started by friends from Sigwang Church." });
}
