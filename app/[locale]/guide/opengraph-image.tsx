import { ogCard } from "@/lib/ogCard";

export const runtime = "edge";
export const alt = "Seoul Guide for Foreigners | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return ogCard({ pill: "SEOUL GUIDE", line1: "Living in", line2: "Seoul", sub: "Visas, housing, banking, healthcare and daily life, from people who live here." });
}
