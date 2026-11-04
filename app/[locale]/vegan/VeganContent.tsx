"use client";

import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import VeganMap from "@/components/guide/VeganMap";

function Inner() {
  return (
    <>
      <SharedNavbar />
      <main className="pt-28">
        <VeganMap headingLevel="h1" />
      </main>
      <SharedFooter />
    </>
  );
}

export default function VeganContent() {
  return (
    <>
      <Inner />
    </>
  );
}
