import type { ReactNode } from "react";
import Link from "@/components/LocaleLink";

/**
 * Inline markup used in article JSON: [label](url) links and **bold**.
 * Internal links (starting with "/") go through LocaleLink; external links
 * open in a new tab. Server component, renders to plain HTML.
 */
const TOKEN = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

const LINK_CLASS = "font-medium text-zinc-950 underline decoration-[#ffd966] decoration-2 underline-offset-2 hover:decoration-[#c9a800]";

export function renderInline(text: string, keyPrefix = "t"): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    const key = `${keyPrefix}-${i++}`;
    if (m[1] !== undefined) {
      const label = renderInline(m[1], key);
      const href = m[2];
      if (href.startsWith("/")) {
        out.push(<Link key={key} href={href} className={LINK_CLASS}>{label}</Link>);
      } else {
        out.push(
          <a key={key} href={href} target="_blank" rel="noopener" className={LINK_CLASS}>
            {label}
          </a>,
        );
      }
    } else {
      out.push(<strong key={key} className="font-semibold text-zinc-950">{m[3]}</strong>);
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** Same text with the markup removed, for JSON-LD and meta tags. */
export function plainText(text: string): string {
  return text.replace(TOKEN, (_all, label: string | undefined, _href: string | undefined, bold: string | undefined) => label ?? bold ?? "");
}
