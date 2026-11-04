import { NextResponse } from "next/server";
import { fetchLumaEvents } from "@/lib/luma";

export type PastEvent = {
  id: string;
  name: string;
  startAt: string;
  endAt?: string;
  timezone?: string;
  coverUrl?: string;
  url: string;
  location?: string;
  /** Full LOCATION line from the feed: venue name, then street address. */
  address?: string;
  cancelled?: boolean;
};

export async function GET() {
  try {
    const events = await fetchLumaEvents("past", 600);
    return NextResponse.json({ events });
  } catch (err) {
    // An outage must not look like "no events": say so, so the UI can show an
    // error instead of an empty calendar.
    console.error("[luma/past] fetch failed", err);
    return NextResponse.json({ events: [], error: "luma_unavailable" }, { status: 502 });
  }
}
