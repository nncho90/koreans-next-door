"use client";

import { useLocale } from "@/lib/i18n";
import SharedNavbar from "@/components/SharedNavbar";
import SharedFooter from "@/components/SharedFooter";
import KoreanAddressGuide from "@/components/guide/daily/KoreanAddressGuide";
import ToolFaqSection from "@/components/tools/ToolFaqSection";
import { addressToolCopy } from "@/lib/addressToolCopy";

export default function AddressContent() {
  const { locale } = useLocale();
  const c = addressToolCopy(locale);

  return (
    <>
      <SharedNavbar />
      <main>
        <section className="bg-white px-6 pt-36 md:px-10">
          <div className="mx-auto max-w-6xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#c9a800]">
              {c.eyebrow}
            </p>
            <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] md:text-6xl">
              {c.h1}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-500 [text-wrap:pretty]">
              {c.lead}
            </p>
          </div>
        </section>
        <KoreanAddressGuide />

        <ToolFaqSection
          eyebrow={c.faqEyebrow}
          heading={c.faqHeading}
          intro={c.faqIntro}
          items={c.faqs.map((f) => ({ q: f.q, a: f.a }))}
        />
      </main>
      <SharedFooter />
    </>
  );
}
