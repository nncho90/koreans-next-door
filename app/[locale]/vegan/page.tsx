import type { Metadata } from "next";
import VeganContent from "./VeganContent";
import { resolvePageLocale, pageMetadata } from "@/lib/i18n/seo";

const PATH = "/vegan";

const META: Metadata = {
  title: "Seoul Vegan Map: Restaurants & Cafes",
  description:
    "Seoul vegan map of restaurants, cafes and bakeries picked by locals. Filter by category, tap a pin for details, and open the place in Naver Maps.",
  keywords: [
    "vegan Seoul",
    "vegan restaurants Seoul",
    "vegan cafes Seoul",
    "plant-based Seoul",
    "서울 비건 맛집",
    "서울 비건 지도",
    "vegan Korea",
  ],
  openGraph: {
    title: "Seoul Vegan Map: Restaurants & Cafes | Koreans Next Door",
    description:
      "Seoul vegan map of restaurants, cafes and bakeries picked by locals. Filter by category, tap a pin for details, and open the place in Naver Maps.",
    url: "https://koreansnextdoor.com/vegan",
  },
  alternates: { canonical: "https://koreansnextdoor.com/vegan" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/vegan">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/vegan">) {
  await resolvePageLocale(params, PATH);
  return <VeganContent />;
}
