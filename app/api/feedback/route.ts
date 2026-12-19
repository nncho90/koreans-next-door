import { head, list, put } from "@vercel/blob";
import { randomUUID } from "crypto";
import { NextResponse } from "next/server";
import type { FeedbackSubmission } from "@/lib/feedbackTypes";
import { keyIsValid } from "@/app/api/reviews/admin/route";
import { clientIp, rateLimit, sameOrigin } from "@/lib/apiGuard";
import { hash } from "@/lib/reviews";

export const dynamic = "force-dynamic";

/**
 * Event survey answers. Each submission is its own blob under `feedback/`
 * with a random, server-chosen name: a post only ever adds one file, and the
 * file's address can't be worked out from outside (the store is public-read,
 * so an unguessable path is what keeps answers private).
 * Submissions saved before this layout live in one array at
 * `knd-feedback.json`, which is still read (never written).
 */

const LEGACY_KEY = "knd-feedback.json";
const PREFIX = "feedback/";
const MAX_BODY_BYTES = 20_000;
const MAX_ANSWERS = 40;
const MAX_ANSWER_CHARS = 2000;

function asSubmission(value: unknown): FeedbackSubmission | null {
  if (!value || typeof value !== "object") return null;
  const v = value as Record<string, unknown>;
  if (typeof v.id !== "string" || !v.id || v.id.length > 64) return null;
  if (typeof v.event !== "string" || !v.event || v.event.length > 120) return null;
  if (typeof v.submittedAt !== "string" || Number.isNaN(Date.parse(v.submittedAt))) return null;
  if (!v.answers || typeof v.answers !== "object" || Array.isArray(v.answers)) return null;

  const entries = Object.entries(v.answers as Record<string, unknown>);
  if (entries.length === 0 || entries.length > MAX_ANSWERS) return null;
  const answers: Record<string, string | number> = {};
  for (const [key, answer] of entries) {
    if (key.length > 60) return null;
    if (typeof answer === "number" && Number.isFinite(answer)) answers[key] = answer;
    else if (typeof answer === "string" && answer.length <= MAX_ANSWER_CHARS) answers[key] = answer;
    else return null;
  }
  return { id: v.id, event: v.event, submittedAt: v.submittedAt, answers };
}

async function fetchJson(url: string): Promise<unknown> {
  try {
    const res = await fetch(url, { cache: "no-store" });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

async function readSubmissions(): Promise<FeedbackSubmission[]> {
  const legacy = (async () => {
    try {
      const info = await head(LEGACY_KEY);
      const data = await fetchJson(info.url);
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  })();
  const fresh = (async () => {
    try {
      const { blobs } = await list({ prefix: PREFIX, limit: 1000 });
      return Promise.all(blobs.map((b) => fetchJson(b.url)));
    } catch {
      return [];
    }
  })();

  const all = [...(await legacy), ...(await fresh)]
    .map(asSubmission)
    .filter((s): s is FeedbackSubmission => s !== null);
  return all.sort((a, b) => a.submittedAt.localeCompare(b.submittedAt));
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  // Fails closed: with no key configured, nobody can read submissions.
  if (!keyIsValid(searchParams.get("key"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const submissions = await readSubmissions();
  return NextResponse.json(submissions, {
    headers: { "cache-control": "no-store", "x-robots-tag": "noindex" },
  });
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: "bad_origin" }, { status: 403 });
  }

  const raw = await req.text().catch(() => "");
  if (!raw || raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "bad_body" }, { status: 400 });
  }
  let parsed: unknown = null;
  try {
    parsed = JSON.parse(raw);
  } catch {
    // falls through to the shape check
  }
  const submission = asSubmission(parsed);
  if (!submission) {
    return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  // Generous on purpose: a whole room fills this in from one venue Wi-Fi address.
  const allowed = await rateLimit("feedback", hash(clientIp(req)), {
    windowMs: 60 * 60 * 1000,
    max: 150,
  });
  if (!allowed) return NextResponse.json({ error: "rate_limited" }, { status: 429 });

  try {
    await put(`${PREFIX}${randomUUID()}.json`, JSON.stringify(submission), {
      access: "public",
      contentType: "application/json",
      addRandomSuffix: false,
    });
  } catch {
    return NextResponse.json({ error: "save_failed" }, { status: 500 });
  }

  return NextResponse.json(submission, { status: 201 });
}
