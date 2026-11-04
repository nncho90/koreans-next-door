import type { Metadata } from "next";
import { readAllReviews } from "@/lib/reviews";
import { keyIsValid } from "@/app/api/reviews/admin/route";
import AdminReviewsClient from "./AdminReviewsClient";
import { resolvePageLocale } from "@/lib/i18n/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Reviews",
  robots: { index: false, follow: false },
};

export default async function AdminReviewsPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ key?: string }>;
}) {
  await resolvePageLocale(params, "/admin/reviews");
  const { key } = await searchParams;

  if (!keyIsValid(key ?? null)) {
    return (
      <main className="mx-auto max-w-md px-6 py-24">
        <h1 className="text-2xl font-bold text-zinc-900">Not available</h1>
        <p className="mt-3 text-zinc-600">
          This page needs a key. Open it with <code>?key=…</code> appended to the address.
        </p>
      </main>
    );
  }

  const reviews = await readAllReviews();
  return <AdminReviewsClient reviews={reviews} adminKey={key!} />;
}
