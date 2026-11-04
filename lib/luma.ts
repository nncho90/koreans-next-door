import type { PastEvent } from "@/app/api/luma/past/route";

const CALENDAR_API_ID = "cal-J0zAgLYj8iOqzD1";
// Luma's public iCal subscription feed. The JSON endpoint
// (api.lu.ma/calendar/get-items) started answering 429 to every caller in
// Oct 2026, so the site reads the same calendar from here instead.
const ICS_URL = `https://api.lu.ma/ics/get?entity=calendar&id=${CALENDAR_API_ID}`;

function unescapeText(s: string) {
  return s
    .replace(/\\n/gi, "\n")
    .replace(/\\([,;\\])/g, "$1");
}

// 20261031T070000Z -> 2026-10-31T07:00:00Z
function icsDate(v: string) {
  const m = v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})(Z)?)?$/);
  if (!m) return v;
  const [, y, mo, d, h = "00", mi = "00", s = "00"] = m;
  return `${y}-${mo}-${d}T${h}:${mi}:${s}Z`;
}

function parseIcs(text: string): PastEvent[] {
  // Unfold continuation lines (RFC 5545: CRLF followed by a space or tab).
  const lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
  const events: PastEvent[] = [];
  let cur: Record<string, string> | null = null;

  for (const line of lines) {
    if (line === "BEGIN:VEVENT") {
      cur = {};
      continue;
    }
    if (line === "END:VEVENT") {
      if (cur?.UID && cur.SUMMARY && cur.DTSTART) {
        const description = unescapeText(cur.DESCRIPTION ?? "");
        const link = description.match(/https:\/\/(?:lu\.ma|luma\.com)\/[\w-]+/)?.[0];
        const id = cur.UID.replace(/@.*$/, "");
        const location = cur.LOCATION ? unescapeText(cur.LOCATION) : undefined;
        events.push({
          id,
          name: unescapeText(cur.SUMMARY),
          startAt: icsDate(cur.DTSTART),
          endAt: cur.DTEND ? icsDate(cur.DTEND) : undefined,
          timezone: "Asia/Seoul",
          url: link ?? `https://lu.ma/${id}`,
          // First segment is the venue name ("시광교회 신촌캠퍼스, Seoul, ...").
          location: location?.split(",")[0].trim() || undefined,
          address: location || undefined,
          cancelled: cur.STATUS === "CANCELLED" || undefined,
        });
      }
      cur = null;
      continue;
    }
    if (!cur) continue;
    const idx = line.indexOf(":");
    if (idx < 0) continue;
    const key = line.slice(0, idx).split(";")[0];
    cur[key] = line.slice(idx + 1);
  }
  return events;
}

export async function fetchLumaEvents(
  period: "future" | "past",
  revalidate: number,
  limit = 10,
): Promise<PastEvent[]> {
  const res = await fetch(ICS_URL, { next: { revalidate } });
  if (!res.ok) throw new Error(`Luma responded with ${res.status}`);
  const all = parseIcs(await res.text());
  const now = Date.now();
  const ends = (e: PastEvent) => new Date(e.endAt ?? e.startAt).getTime();
  const start = (e: PastEvent) => new Date(e.startAt).getTime();
  return period === "future"
    ? all.filter((e) => ends(e) >= now).sort((a, b) => start(a) - start(b)).slice(0, limit)
    : all.filter((e) => ends(e) < now).sort((a, b) => start(b) - start(a)).slice(0, limit);
}
