import { list, put } from "@vercel/blob";

/**
 * Shared checks for the public write endpoints (reviews, pins, feedback).
 */

const ALLOWED_HOSTS = [
  "koreansnextdoor.com",
  "www.koreansnextdoor.com",
  "localhost:3000",
  "localhost:3111",
];

/** Browsers send Origin on every cross-site POST, so a missing or foreign one is not our form. */
export function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin") ?? req.headers.get("referer");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    return (
      ALLOWED_HOSTS.includes(host) ||
      host.endsWith(".vercel.app") ||
      (process.env.NODE_ENV !== "production" && host.startsWith("localhost:"))
    );
  } catch {
    return false;
  }
}

export function clientIp(req: Request): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

/**
 * Sliding-window limit, one small file per bucket and hashed IP so posts from
 * different people never contend for the same file. A storage failure lets the
 * request through: the limit is a spam brake, and it should never block a real visitor.
 */
export async function rateLimit(
  bucket: string,
  ipHash: string,
  { windowMs, max }: { windowMs: number; max: number }
): Promise<boolean> {
  const key = `ratelimit/${bucket}/${ipHash}.json`;
  const now = Date.now();
  let stamps: number[] = [];

  try {
    const { blobs } = await list({ prefix: key, limit: 1 });
    if (blobs.length > 0) {
      const res = await fetch(blobs[0].url, { cache: "no-store" });
      const parsed: unknown = res.ok ? await res.json() : [];
      if (Array.isArray(parsed)) stamps = parsed.filter((t): t is number => typeof t === "number");
    }
  } catch {
    stamps = [];
  }

  const recent = stamps.filter((t) => now - t < windowMs);
  if (recent.length >= max) return false;

  recent.push(now);
  await put(key, JSON.stringify(recent), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  }).catch(() => undefined);

  return true;
}
