import Link from "@/components/LocaleLink";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import GuideFAQ from "@/components/guide/GuideFAQ";
import { PILLAR_NAMES, resolveRelated, type Article, type ArticleBlock } from "@/lib/articles";
import { renderInline } from "./RichText";

const EN_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-11-04" -> "November 4, 2026" (built by hand so server output never depends on the runtime locale). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${EN_MONTHS[m - 1]} ${d}, ${y}`;
}

/** Inline markup ([label](url), **bold**) reduced to its visible text. */
function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

const CALLOUT: Record<"warn" | "info" | "tip", { box: string; label: string; title: string }> = {
  warn: { box: "border-amber-200 bg-amber-50", label: "text-amber-700", title: "Watch out" },
  info: { box: "border-zinc-200 bg-[#fafaf8]", label: "text-zinc-500", title: "Good to know" },
  tip: { box: "border-emerald-200 bg-emerald-50", label: "text-emerald-700", title: "Tip" },
};

function Block({ block, k }: { block: ArticleBlock; k: string }) {
  switch (block.type) {
    case "p":
      return <p className="text-pretty leading-relaxed text-zinc-700">{renderInline(block.text, k)}</p>;
    case "ul":
      return (
        <ul className="list-disc space-y-2 pl-5 leading-relaxed text-zinc-700 marker:text-[#c9a800]">
          {block.items.map((item, i) => (
            <li key={i} className="text-pretty pl-1">{renderInline(item, `${k}-${i}`)}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="list-decimal space-y-2 pl-5 leading-relaxed text-zinc-700 marker:font-semibold marker:text-zinc-400">
          {block.items.map((item, i) => (
            <li key={i} className="text-pretty pl-1">{renderInline(item, `${k}-${i}`)}</li>
          ))}
        </ol>
      );
    case "table":
      // Desktop: a normal table. Under 640px each row becomes a card of
      // "header: value" pairs so no column hides off screen.
      return (
        <div className="sm:-mx-6 sm:overflow-x-auto sm:px-6 md:mx-0 md:px-0">
          <table className="w-full border-collapse text-left text-sm max-sm:block sm:min-w-[32rem] sm:overflow-hidden sm:rounded-xl sm:border sm:border-zinc-200">
            <thead className="bg-[#fafaf8] max-sm:sr-only">
              <tr>
                {block.headers.map((h, i) => (
                  <th key={i} scope="col" className="border-b border-zinc-200 px-4 py-3 font-semibold text-zinc-950">
                    {renderInline(h, `${k}-h${i}`)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="max-sm:block max-sm:space-y-3 sm:divide-y sm:divide-zinc-100">
              {block.rows.map((row, r) => (
                <tr key={r} className="align-top max-sm:block max-sm:overflow-hidden max-sm:rounded-xl max-sm:border max-sm:border-zinc-200">
                  {row.map((cell, c) => (
                    <td
                      key={c}
                      className={`px-4 py-3 leading-relaxed max-sm:block ${
                        c === 0
                          ? "font-medium text-zinc-900 max-sm:bg-[#fafaf8] max-sm:font-semibold"
                          : "text-zinc-600 max-sm:border-t max-sm:border-zinc-100 max-sm:py-2.5"
                      }`}
                    >
                      {c > 0 && block.headers[c] && (
                        <span aria-hidden="true" className="mb-0.5 block text-xs font-semibold text-zinc-500 sm:hidden">
                          {plainText(block.headers[c])}
                        </span>
                      )}
                      {renderInline(cell, `${k}-${r}-${c}`)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "callout": {
      const tone = CALLOUT[block.tone] ?? CALLOUT.info;
      return (
        <aside className={`rounded-2xl border px-5 py-4 ${tone.box}`}>
          <p className={`mb-1 text-xs font-bold uppercase tracking-widest ${tone.label}`}>{tone.title}</p>
          <p className="text-pretty leading-relaxed text-zinc-800">{renderInline(block.text, k)}</p>
        </aside>
      );
    }
  }
}

export default function ArticleView({ article, trail }: { article: Article; trail: { href: string; name: string }[] }) {
  const related = article.related.map(resolveRelated).filter((r) => r !== undefined);

  return (
    <>
      <SharedNavbar />
      <main className="bg-white">
        <article className="px-6 pt-36 pb-16 md:px-10">
          <div className="mx-auto max-w-[70ch]">
            {/* Breadcrumb trail */}
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-zinc-400">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {trail.map((c, i) => (
                  <li key={c.href} className="flex items-center gap-2">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    {i < trail.length - 1 ? (
                      <Link href={c.href} className="transition-colors hover:text-zinc-950">{c.name}</Link>
                    ) : (
                      <span aria-current="page" className="text-zinc-600">{c.name}</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>

            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">
              {PILLAR_NAMES[article.pillar] ?? "Seoul Guide"}
            </p>
            <h1 className="text-balance text-4xl font-bold tracking-tight text-zinc-950 md:text-5xl">{article.h1}</h1>
            <p className="mt-5 text-sm text-zinc-500">
              <span className="font-medium text-zinc-700">
                Last verified <time dateTime={article.lastVerified}>{formatDate(article.lastVerified)}</time>
              </span>
              <span aria-hidden="true"> · </span>
              Fact-checked against official sources
            </p>

            {/* Answer first */}
            <div className="mt-8 rounded-2xl border border-[#ffd966] bg-[#fff9e0] px-6 py-5">
              <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#a68a00]">Short answer</p>
              <p className="text-pretty text-lg leading-relaxed text-zinc-900">{renderInline(article.answer, "answer")}</p>
            </div>

            {article.koreanTerms.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-zinc-400">Korean terms you will see</h2>
                <ul className="flex flex-wrap gap-2">
                  {article.koreanTerms.map((term) => (
                    <li key={term.en} className="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-sm">
                      <span className="text-zinc-600">{term.en}</span>
                      <span className="mx-1.5 text-zinc-300" aria-hidden="true">/</span>
                      <span lang="ko" className="font-medium text-zinc-950">{term.ko}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {article.sections.map((section, s) => (
              <section key={s} className="mt-12">
                <h2 className="mb-4 text-balance text-2xl font-bold tracking-tight text-zinc-950 md:text-3xl">{section.heading}</h2>
                <div className="space-y-5">
                  {section.blocks.map((block, b) => (
                    <Block key={b} block={block} k={`s${s}b${b}`} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </article>

        {article.faqs.length > 0 && <GuideFAQ faqs={article.faqs} locale="en" />}

        <section className="px-6 pb-16 md:px-10">
          <div className="mx-auto max-w-[70ch] space-y-12">
            {article.sources.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-bold tracking-tight text-zinc-950">Sources</h2>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-zinc-600 marker:text-zinc-400">
                  {article.sources.map((src) => (
                    <li key={src.url + src.label} className="pl-1">
                      <a href={src.url} target="_blank" rel="noopener" className="text-zinc-800 underline decoration-zinc-300 underline-offset-2 hover:decoration-[#c9a800]">
                        {src.label}
                      </a>
                      <span className="text-zinc-400"> (accessed {formatDate(src.accessed)})</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {related.length > 0 && (
              <div>
                <h2 className="mb-4 text-xl font-bold tracking-tight text-zinc-950">Related guides</h2>
                <div className="grid gap-px overflow-hidden rounded-2xl bg-zinc-200 sm:grid-cols-2">
                  {related.map((r) => (
                    <Link key={r.href} href={r.href} className="group flex flex-col bg-white p-5 transition-colors hover:bg-zinc-50">
                      <span className="text-balance font-semibold leading-snug text-zinc-950">{r.title}</span>
                      {r.description && <span className="mt-1.5 text-pretty text-sm leading-relaxed text-zinc-500">{r.description}</span>}
                      <span className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-400 transition-colors group-hover:text-[#c9a800]">
                        Read <span className="inline-block transition-transform group-hover:translate-x-0.5">→</span>
                      </span>
                    </Link>
                  ))}
                  {/* An odd count leaves one grey cell on the 2-column grid; a white filler covers it. */}
                  {related.length % 2 === 1 && <div className="hidden bg-white sm:block" aria-hidden="true" />}
                </div>
              </div>
            )}

            <p className="border-t border-zinc-100 pt-6 text-sm text-zinc-500">
              Spotted something out of date?{" "}
              <Link href="/#contact" className="font-medium text-zinc-800 underline decoration-[#ffd966] decoration-2 underline-offset-2">
                Tell us
              </Link>{" "}
              and we will check it.
            </p>
          </div>
        </section>
      </main>
      <SharedFooter />
    </>
  );
}
