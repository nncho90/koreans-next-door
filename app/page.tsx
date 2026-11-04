import type { Metadata } from "next";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Koreans Next Door — Seoul Expat Community",
  description: "Walking alongside you so we can all feel at home in a foreign land. A community of locals and internationals in Seoul.",
  keywords: ["Seoul expat community", "internationals in Seoul", "meet people Seoul", "Seoul English speakers", "Korea foreigner community"],
  openGraph: {
    title: "Koreans Next Door — Seoul Expat Community",
    description: "Walking alongside you so we can all feel at home in a foreign land. A hospitality community for internationals in Seoul.",
    url: "https://koreansnextdoor.com",
  },
};

export default function Page() {
  return <HomeContent />;
}
