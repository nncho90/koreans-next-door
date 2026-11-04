import type { Metadata } from "next";
import { Suspense } from "react";
import FeedbackClient from "./FeedbackClient";
import { resolvePageLocale } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: "KND Feedback",
  description: "Share your feedback about a Koreans Next Door event",
  robots: { index: false, follow: false },
};

export default async function FeedbackPage({ params }: PageProps<"/[locale]/feedback">) {
  await resolvePageLocale(params, "/feedback");
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#fafaf8]" />}>
      <FeedbackClient />
    </Suspense>
  );
}
