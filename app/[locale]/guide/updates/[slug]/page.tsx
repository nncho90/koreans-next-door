import type { Metadata } from "next";
import { ArticleRoute, articleMetadata, articleStaticParams } from "@/lib/articleRoute";

const PILLAR = "updates";

// Only the articles in content/articles are served, in English only.
export const dynamicParams = false;

export function generateStaticParams() {
  return articleStaticParams(PILLAR);
}

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/updates/[slug]">): Promise<Metadata> {
  return articleMetadata(PILLAR, params);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/updates/[slug]">) {
  return <ArticleRoute pillar={PILLAR} params={params} />;
}
