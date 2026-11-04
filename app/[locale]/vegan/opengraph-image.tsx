import { ogCard } from "@/lib/ogCard";

export const runtime = "edge";
export const alt = "Seoul Vegan Map | Koreans Next Door";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return ogCard({ pill: "VEGAN MAP", line1: "Eat vegan", line2: "in Seoul", sub: "Restaurants, cafes and bakeries across the city, picked by locals." });
}
