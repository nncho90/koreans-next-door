"use client";

import Image from "next/image";
import { ArrowRight, CaretDown } from "@phosphor-icons/react";
import { useLocale } from "@/lib/i18n";
import { WRAPPED_COPY, WRAPPED_STATS, WRAPPED_URL } from "@/lib/wrappedCopy";
import styles from "./WrappedHero.module.css";

const ROWS = [
  ["knd-21", "knd-07", "knd-15", "knd-04", "knd-13"],
  ["knd-16", "hero-1", "knd-11", "knd-14", "knd-06"],
  ["knd-17", "knd-03", "knd-09", "knd-20", "jan28-exchange"],
];

// Seasonal first screen. page.tsx decides when it shows (see wrappedIsOn).
export default function WrappedHero() {
  const { locale } = useLocale();
  const c = WRAPPED_COPY[locale];
  const stats = [
    [WRAPPED_STATS.events, c.events],
    [WRAPPED_STATS.people, c.people],
    [WRAPPED_STATS.countries, c.countries],
  ];

  return (
    <section
      aria-labelledby="wrapped-title"
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-[#151412] text-white"
    >
      <div aria-hidden="true" className="absolute inset-0 grid grid-rows-3 gap-2 opacity-80">
        {ROWS.map((row, r) => (
          <div key={r} className={`${styles.row} ${r === 1 ? styles.reverse : ""}`}>
            {[0, 1, 2, 3].flatMap((copy) =>
              row.map((name) => (
                <div key={`${copy}-${name}`} className={styles.photo}>
                  <Image src={`/wrapped/${name}.webp`} alt="" fill unoptimized className="object-cover" />
                </div>
              )),
            )}
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 75% 65% at center, rgba(21,20,18,.86), rgba(21,20,18,.66) 55%, rgba(21,20,18,.2)), linear-gradient(to bottom, rgba(21,20,18,.75), transparent 18%)",
        }}
      />

      <div className="relative z-10 flex w-full flex-col items-center px-5 pb-8 pt-20 text-center">
        <p className="text-lg font-semibold md:text-2xl">{c.kicker}</p>
        <h2
          id="wrapped-title"
          className="mt-3 font-black leading-[0.86] tracking-[-0.055em] text-[#ffd966]"
          style={{ fontSize: "min(21vw, 19dvh, 15rem)" }}
        >
          KND
          <br />
          Wrapped
        </h2>

        <dl className="mt-8 flex items-start justify-center gap-7 md:gap-14">
          {stats.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm font-medium text-white/85 md:text-lg">{label}</dt>
              <dd className="text-4xl font-black leading-none tracking-tight md:text-6xl">{n}</dd>
            </div>
          ))}
        </dl>

        <p className="mt-7 max-w-xl text-base font-medium text-white/90 [text-wrap:balance] [word-break:keep-all] md:text-xl">
          {c.lead}
        </p>

        <a
          href={WRAPPED_URL}
          target="_blank"
          rel="noopener"
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#ffd966] px-7 py-4 text-lg font-bold text-[#151412] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white active:scale-[0.98] md:px-9 md:text-xl"
        >
          {c.open}
          <ArrowRight size={22} weight="bold" aria-hidden="true" />
        </a>
        <a
          href="#meet-knd"
          className="mt-5 inline-flex items-center gap-1.5 py-2 text-base font-medium text-white/85 underline-offset-4 hover:text-white hover:underline"
        >
          {c.newHere}
          <CaretDown size={16} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
