import { NextResponse } from "next/server";
import type { PastEvent } from "@/app/api/luma/past/route";
import { fetchLumaEvents } from "@/lib/luma";

export const revalidate = 3600;

export type UpcomingEvent = PastEvent;

export async function GET() {
  try {
    const events: UpcomingEvent[] = await fetchLumaEvents("future", 3600);
    return NextResponse.json({ events });
  } catch (err) {
    // An outage must not look like "no events": say so, so the hero can fall
    // back to the weekly rhythm rather than claiming nothing is scheduled.
    console.error("[luma/upcoming] fetch failed", err);
    return NextResponse.json({ events: [], error: "luma_unavailable" }, { status: 502 });
  }
}
