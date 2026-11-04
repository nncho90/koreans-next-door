import type { Metadata } from "next";
import Link from "@/components/LocaleLink";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import { articlesFor, articlePath } from "@/lib/articles";
import { formatDate } from "@/components/guide/article/ArticleView";
import { resolvePageLocale, pageMetadata, breadcrumbJsonLd } from "@/lib/i18n/seo";

const PATH = "/guide/updates";

const META: Metadata = {
  title: "Rule Changes for Foreigners in Korea, by Year",
  description:
    "Yearly changelogs of the visa, tax, insurance and housing rules that changed for foreigners in Korea, each checked against official sources.",
  openGraph: {
    title: "Rule Changes for Foreigners in Korea, by Year | Koreans Next Door",
    description:
      "Yearly changelogs of the visa, tax, insurance and housing rules that changed for foreigners in Korea, each checked against official sources.",
  },
};

export async function generateMetadata({ params }: PageProps<"/[locale]/guide/updates">): Promise<Metadata> {
  const locale = await resolvePageLocale(params, PATH);
  return pageMetadata(PATH, locale, META);
}

export default async function Page({ params }: PageProps<"/[locale]/guide/updates">) {
  const locale = await resolvePageLocale(params, PATH);
  const updates = articlesFor("updates").sort((a, b) => b.slug.localeCompare(a.slug));
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={breadcrumbJsonLd(locale, [{ path: "/guide", name: "Seoul Guide" }, { path: PATH, name: "What Changed" }])}
      />
      <SharedNavbar />
      <main className="bg-white">
        <section className="px-6 pt-40 pb-12 md:px-10">
          <div className="mx-auto max-w-5xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">What Changed</p>
            <h1 className="text-balance text-5xl font-bold tracking-tight text-zinc-950 md:text-7xl">
              Rule changes,
              <br />
              year by year
            </h1>
            <p className="mt-4 max-w-xl text-pretty text-lg text-zinc-500">
              Visa, tax, insurance and housing rules that changed for foreigners in Korea, with the official source for each one.
            </p>
          </div>
        </section>
        <section className="px-6 pb-20 md:px-10">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-px overflow-hidden rounded-2xl bg-zinc-200">
              {updates.map((a) => (
                <Link key={a.slug} href={articlePath(a)} className="group flex flex-col bg-white p-6 transition-colors hover:bg-zinc-50">
                  <span className="text-xs font-bold uppercase tracking-widest text-zinc-400">
                    Last verified {formatDate(a.lastVerified)}
                  </span>
                  <span className="mt-2 text-balance text-xl font-bold text-zinc-950">{a.h1}</span>
                  <span className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-zinc-500">{a.description}</span>
                  <span className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-[#c9a800]">
                    Read <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}
