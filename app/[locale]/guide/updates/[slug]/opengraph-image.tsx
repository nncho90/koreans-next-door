import { articleOgImage, articleStaticParams, OG_SIZE } from "@/lib/articleRoute";

const PILLAR = "updates";

export const alt = "In-depth guide | Koreans Next Door";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return articleStaticParams(PILLAR);
}

export default async function OGImage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  return articleOgImage(PILLAR, params);
}
