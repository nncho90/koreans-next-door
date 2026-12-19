import { notFound } from "next/navigation";

// Any URL no other route matches lands here, so it gets the site's own
// not-found page (app/[locale]/not-found.tsx) instead of Next's bare default.
export default function CatchAll() {
  notFound();
}
