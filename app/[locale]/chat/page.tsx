import type { Metadata } from "next";
import ChatContent from "./ChatContent";
import { resolvePageLocale, pageMetadata } from "@/lib/i18n/seo";

const PATH = "/chat";

const META: Metadata = {
  title: "KakaoTalk Group Chat",
  description:
    "How the Koreans Next Door KakaoTalk group chat works: introduce yourself first, then read the ground rules on what to share and who to ask.",
  openGraph: {
    title: "KakaoTalk Group Chat | Koreans Next Door",
    description:
      "How the Koreans Next Door KakaoTalk group chat works: introduce yourself first, then read the ground rules on what to share and who to ask.",
    url: "https://koreansnextdoor.com/chat",
  },
  alternates: { canonical: "https://koreansnextdoor.com/chat" },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/chat">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/chat">) {
  await resolvePageLocale(params, PATH);
  return <ChatContent />;
}
