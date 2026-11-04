"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "@/components/LocaleLink";
import { usePathname } from "next/navigation";
import { List, X, CaretDownIcon as CaretDown } from "@phosphor-icons/react";
import { useLocale } from "@/lib/i18n";
import { localizeHref, splitLocale } from "@/lib/i18n/routing";
import { guideGroups, guideCategories, getGuideLabel, getGuideCategoryLabel } from "@/lib/guideData";
import LanguagePicker from "@/components/LanguagePicker";
import Icon, { type IconName } from "@/components/Icon";

const TOOLS = [
  { href: "/tools", icon: "wrench", labelEn: "All Tools", labelKo: "모든 도구" },
  { href: "/tools/address", icon: "house", labelEn: "Address Converter", labelKo: "영문 주소 변환기" },
  { href: "/tools/phrasebook", icon: "chat", labelEn: "Phrasebook", labelKo: "상황별 한국어" },
  { href: "/tools/forms", icon: "document", labelEn: "Form Decoder", labelKo: "서류 해석기" },
];

// Column layout: col1 = getting-started + discover, col2 = living-here, col3 = wellbeing + tools (hardcoded below)
const COL_CATEGORIES = [
  ["getting-started", "discover"],
  ["living-here"],
] as const;

const SCRAMBLE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const SITE_TITLE = "koreans next door";

function useScramble() {
  const [display, setDisplay] = useState(SITE_TITLE);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scramble = () => {
    let iteration = 0;
    const totalSteps = SITE_TITLE.length * 3;

    const step = () => {
      setDisplay(
        SITE_TITLE.split("").map((char, i) => {
          if (char === " ") return " ";
          if (i < Math.floor(iteration / 3)) return SITE_TITLE[i];
          return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        }).join("")
      );
      iteration++;
      if (iteration <= totalSteps) {
        timerRef.current = setTimeout(step, 30);
      }
    };

    if (timerRef.current) clearTimeout(timerRef.current);
    step();
  };

  const reset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setDisplay(SITE_TITLE);
  };

  return { display, scramble, reset };
}

export default function SharedNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const { display, scramble, reset } = useScramble();
  const { t, locale } = useLocale();
  // Unprefixed path ("/ko/guide/visa" -> "/guide/visa") so the checks below work in every locale.
  const pathname = splitLocale(usePathname()).path;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isGuide =
    pathname === "/guide" ||
    pathname.startsWith("/guide/") ||
    pathname === "/tools" ||
    pathname.startsWith("/tools/") ||
    pathname === "/vegan";

  const lightHero =
    pathname === "/guide" ||
    pathname === "/guide/explore" ||
    pathname === "/guide/pinch" ||
    pathname === "/guide/health" ||
    pathname === "/guide/housing" ||
    pathname === "/guide/visa" ||
    pathname === "/guide/money" ||
    pathname === "/guide/daily" ||
    pathname === "/guide/work" ||
    pathname === "/guide/mental-health" ||
    pathname === "/tools" ||
    pathname === "/tools/address" ||
    pathname === "/tools/phrasebook" ||
    pathname === "/tools/forms" ||
    pathname === "/vegan";

  const dark = scrolled || lightHero;

  function getToolLabel(tool: typeof TOOLS[number]): string {
    return locale === "ko" ? tool.labelKo : tool.labelEn;
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? "bg-white/95 backdrop-blur-md border-b border-zinc-200/60 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-10">
          {/* Logo */}
          <Link
            href="/"
            className={`text-sm font-bold tracking-tight lowercase transition-colors duration-300 font-mono ${
              dark || menuOpen ? "text-zinc-900" : "text-white"
            }`}
            onMouseEnter={scramble}
            onMouseLeave={reset}
          >
            {display}
          </Link>

          {/* Desktop cluster */}
          <div className="hidden md:flex items-center gap-6">
            {[
              { label: t.navbar.ourStory, href: localizeHref("/#mission", locale) },
              { label: t.navbar.events, href: localizeHref("/#events", locale) },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative text-sm font-medium transition-colors duration-300 ${
                  dark ? "text-zinc-600 hover:text-zinc-900" : "text-white/70 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}

            {/* Guides dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setGuidesOpen(true)}
              onMouseLeave={() => setGuidesOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-sm font-medium transition-colors duration-300 ${
                  isGuide
                    ? "text-[#c9a800] font-semibold"
                    : dark
                    ? "text-zinc-600 hover:text-zinc-900"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {t.navbar.guides}
                <CaretDown
                  size={12}
                  weight="bold"
                  className={`transition-transform duration-200 ${guidesOpen ? "rotate-180" : ""}`}
                />
              </button>

              <AnimatePresence>
                {guidesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.14 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[660px] rounded-2xl bg-white shadow-xl shadow-zinc-200/70 border border-zinc-100/80 p-5"
                  >
                    <div className="grid grid-cols-3 gap-5">
                      {/* Col 1 & 2: categories */}
                      {COL_CATEGORIES.map((catIds, colIdx) => (
                        <div key={colIdx} className="space-y-5">
                          {catIds.map((catId) => {
                            const cat = guideCategories.find((c) => c.id === catId)!;
                            const guides = guideGroups.filter((g) => g.category === catId);
                            return (
                              <div key={catId}>
                                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                  {getGuideCategoryLabel(cat, locale)}
                                </p>
                                <div className="space-y-0.5">
                                  {guides.map((g) => (
                                    <Link
                                      key={g.href}
                                      href={g.href}
                                      onClick={() => setGuidesOpen(false)}
                                      className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                                        pathname === g.href
                                          ? "bg-[#fff9e0] text-zinc-900 font-semibold"
                                          : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                                      }`}
                                    >
                                      <Icon name={g.icon} size={18} />
                                      {getGuideLabel(g, locale)}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      ))}

                      {/* Col 3: Wellbeing + Tools */}
                      <div className="space-y-5">
                        {(() => {
                          const cat = guideCategories.find((c) => c.id === "wellbeing")!;
                          const guides = guideGroups.filter((g) => g.category === "wellbeing");
                          return (
                            <div>
                              <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                                {getGuideCategoryLabel(cat, locale)}
                              </p>
                              <div className="space-y-0.5">
                                {guides.map((g) => (
                                  <Link
                                    key={g.href}
                                    href={g.href}
                                    onClick={() => setGuidesOpen(false)}
                                    className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                                      pathname === g.href
                                        ? "bg-[#fff9e0] text-zinc-900 font-semibold"
                                        : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                                    }`}
                                  >
                                    <Icon name={g.icon} size={18} />
                                    {getGuideLabel(g, locale)}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          );
                        })()}

                        {/* Tools */}
                        <div>
                          <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                            {t.navbar.tools}
                          </p>
                          <div className="space-y-0.5">
                            {TOOLS.map((tool) => (
                              <Link
                                key={tool.href}
                                href={tool.href}
                                onClick={() => setGuidesOpen(false)}
                                className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors ${
                                  pathname === tool.href
                                    ? "bg-[#fff9e0] text-zinc-900 font-semibold"
                                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900"
                                }`}
                              >
                                <Icon name={tool.icon as IconName} size={18} />
                                {getToolLabel(tool)}
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Divider */}
            <div
              className={`h-4 w-px transition-colors duration-300 ${
                dark ? "bg-zinc-200" : "bg-white/20"
              }`}
            />

            {/* Language picker */}
            <LanguagePicker dark={dark} />

            {/* Join us CTA */}
            <motion.a
              href={localizeHref("/#contact", locale)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                dark
                  ? "bg-zinc-950 text-white hover:bg-zinc-800"
                  : "bg-white text-zinc-950 hover:bg-zinc-100"
              }`}
            >
              {t.navbar.joinUs}
            </motion.a>
          </div>

          {/* Mobile: globe + hamburger */}
          <div className="md:hidden flex items-center gap-1">
            <LanguagePicker dark={dark || menuOpen} />
          <button
            className="p-2 -mr-1"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X size={22} weight="bold" className="text-zinc-900" />
            ) : (
              <List
                size={22}
                weight="bold"
                className={dark || menuOpen ? "text-zinc-900" : "text-white"}
              />
            )}
          </button>
          </div>
        </div>

        {/* Guide sub-nav — scrollable pills on guide/tool pages */}
        {isGuide && (
          <div
            className="mx-auto max-w-7xl px-6 md:px-10 pb-2 pt-0.5 overflow-x-auto"
            style={{
              scrollbarWidth: "none",
              maskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
              WebkitMaskImage: "linear-gradient(to right, black calc(100% - 48px), transparent)",
            }}
          >
            <div className="flex items-center gap-1.5 min-w-max">
              {guideGroups.map((g) => {
                const active = pathname === g.href;
                return (
                  <Link
                    key={g.href}
                    href={g.href}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                      active
                        ? "bg-[#ffd966] text-zinc-950"
                        : dark
                        ? "text-zinc-500 hover:text-zinc-800"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon name={g.icon} size={16} className="mr-1 inline-block align-[-3px]" />{getGuideLabel(g, locale)}
                  </Link>
                );
              })}
              {/* Tools in sub-nav */}
              {TOOLS.map((tool) => {
                const active = pathname === tool.href;
                return (
                  <Link
                    key={tool.href}
                    href={tool.href}
                    className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-200 whitespace-nowrap ${
                      active
                        ? "bg-[#ffd966] text-zinc-950"
                        : dark
                        ? "text-zinc-500 hover:text-zinc-800"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <Icon name={tool.icon as IconName} size={16} className="mr-1 inline-block align-[-3px]" />{getToolLabel(tool)}
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 top-[57px] z-40 bg-white overflow-y-auto md:hidden"
          >
            <div className="px-6 py-6 space-y-1">
              {[
                { label: t.navbar.ourStory, href: localizeHref("/#mission", locale) },
                { label: t.navbar.events, href: localizeHref("/#events", locale) },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base font-semibold text-zinc-900 border-b border-zinc-100"
                >
                  {link.label}
                </a>
              ))}

              {/* Categorized guide sections */}
              {guideCategories.map((cat) => {
                const catGuides = guideGroups.filter((g) => g.category === cat.id);
                return (
                  <div key={cat.id} className="pt-4">
                    <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                      {getGuideCategoryLabel(cat, locale)}
                    </p>
                    <div className="space-y-0">
                      {catGuides.map((g) => {
                        const active = pathname === g.href;
                        return (
                          <Link
                            key={g.href}
                            href={g.href}
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-center gap-2.5 py-2.5 text-sm border-b border-zinc-50 transition-colors ${
                              active
                                ? "text-[#c9a800] font-semibold"
                                : "text-zinc-600 font-medium"
                            }`}
                          >
                            <Icon name={g.icon} size={18} />
                            {getGuideLabel(g, locale)}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

              {/* Tools */}
              <div className="pt-4">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                  {t.navbar.tools}
                </p>
                <div className="space-y-0">
                  {TOOLS.map((tool) => (
                    <Link
                      key={tool.href}
                      href={tool.href}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 py-2.5 text-sm border-b border-zinc-50 text-zinc-600 font-medium"
                    >
                      <Icon name={tool.icon as IconName} size={18} />
                      {getToolLabel(tool)}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Join us CTA */}
              <div className="pt-4">
                <Link
                  href="/#contact"
                  onClick={() => setMenuOpen(false)}
                  className="block w-full rounded-full bg-zinc-950 py-3 text-center text-sm font-semibold text-white"
                >
                  {t.navbar.joinUs}
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
