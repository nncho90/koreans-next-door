import { head, list, put } from "@vercel/blob";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import { clientIp, rateLimit, sameOrigin } from "@/lib/apiGuard";
import { containsLinkOrMarkup, hash } from "@/lib/reviews";

export const dynamic = "force-dynamic";

/**
 * Globe pins. Each pin is its own blob under `pins/`, so a post only ever
 * writes one new file and can never lose or corrupt the pins already there.
 * Pins saved before this layout live in one array at `knd-pins.json`, which
 * is still read (never written).
 */

const LEGACY_KEY = "knd-pins.json";
const PREFIX = "pins/";

const MAX = { name: 40, city: 80, country: 80, note: 160, instagram: 30 } as const;

interface Pin {
  lat: number;
  lng: number;
  name: string;
  city: string;
  country: string;
  note: string;
  instagram?: string;
}

/** Stored data is checked on the way out too: the globe renders these fields directly. */
function asPin(value: unknown): Pin | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.lat !== "number" || !Number.isFinite(v.lat) || Math.abs(v.lat) > 90) return null;
  if (typeof v.lng !== "number" || !Number.isFinite(v.lng) || Math.abs(v.lng) > 180) return null;
  if (typeof v.name !== "string" || typeof v.city !== "string" || typeof v.note !== "string") {
    return null;
  }
  return {
    lat: v.lat,
    lng: v.lng,
    name: v.name,
    city: v.city,
    country: typeof v.country === "string" ? v.country : "",
    note: v.note,
    ...(typeof v.instagram === "string" && v.instagram ? { instagram: v.instagram } : {}),
  };
}

async function fetchJson(url: string): Promise<unknown> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function readLegacyPins(): Promise<Pin[]> {
  try {
    const info = await head(LEGACY_KEY);
    const data = await fetchJson(info.url);
    return Array.isArray(data) ? data.map(asPin).filter((p): p is Pin => p !== null) : [];
  } catch {
    return [];
  }
}

async function readNewPins(): Promise<Pin[]> {
  try {
    const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
    const sorted = [...blobs].sort(
      (a, b) => new Date(a.uploadedAt).getTime() - new Date(b.uploadedAt).getTime()
    );
    const pins = await Promise.all(sorted.map((b) => fetchJson(b.url).then(asPin)));
    return pins.filter((p): p is Pin => p !== null);
  } catch {
    return [];
  }
}

function bad(error: string, status = 400) {
  return NextResponse.json({ error }, { status });
}

export async function GET() {
  const [legacy, fresh] = await Promise.all([readLegacyPins(), readNewPins()]);
  return NextResponse.json([...legacy, ...fresh], { headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return bad("bad_origin", 403);

  const body: unknown = await req.json().catch(() => null);
  if (!body || typeof body !== "object") return bad("bad_body");
  const b = body as Record<string, unknown>;

  const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const name = text(b.name);
  const city = text(b.city);
  const country = text(b.country);
  const note = text(b.note);
  const instagram = text(b.instagram).replace(/^@+/, "");

  if (!name || name.length > MAX.name) return bad("bad_name");
  if (!city || city.length > MAX.city) return bad("bad_city");
  if (country.length > MAX.country) return bad("bad_country");
  if (!note || note.length > MAX.note) return bad("bad_note");
  if (instagram && !/^[A-Za-z0-9._]{1,30}$/.test(instagram)) return bad("bad_instagram");
  if ([name, city, country, note].some(containsLinkOrMarkup)) return bad("no_links");

  const pin = asPin({ lat: b.lat, lng: b.lng, name, city, country, note, instagram });
  if (!pin) return bad("bad_location");

  const allowed = await rateLimit("pins", hash(clientIp(req)), {
    windowMs: 60 * 60 * 1000,
    max: 5,
  });
  if (!allowed) return bad("rate_limited", 429);

  try {
    await put(`${PREFIX}${randomUUID()}.json`, JSON.stringify(pin), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } catch {
    return bad("save_failed", 500);
  }

  return NextResponse.json(pin, { status: 201 });
}
