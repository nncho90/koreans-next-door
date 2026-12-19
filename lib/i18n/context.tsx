"use client";

import { createContext, useContext, useEffect, useTransition } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type { Locale, Dictionary } from "./types";
import { en } from "./en";
import { DEFAULT_LOCALE, hasLocaleVersion, isLocale, splitLocale, switchLocalePath } from "./routing";

const STORAGE_KEY = "knd-locale";
const SESSION_KEY = "knd-locale-restored";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
  isLoading: boolean;
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "en",
  setLocale: () => {},
  t: en,
  isLoading: false,
});

/**
 * The locale comes from the URL (app/[locale]/layout.tsx passes it in with
 * its dictionary), so the server renders every language. Switching language
 * navigates to the same page under the other locale prefix.
 */
export function LocaleProvider({
  children,
  locale,
  dictionary,
}: {
  children: ReactNode;
  locale: Locale;
  dictionary: Dictionary;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isLoading, startTransition] = useTransition();

  // A returning visitor who picked a language before gets it back once per
  // browser session. Crawlers and first-time visitors have nothing stored, so
  // they always see the URL they asked for (no Accept-Language or IP guessing).
  useEffect(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, "1");
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored || !isLocale(stored) || stored === locale) return;
      // Only follow the stored choice from an English (unprefixed) URL: a
      // prefixed link someone shared means that language on purpose.
      if (locale !== DEFAULT_LOCALE) return;
      // A page with no version in the stored language stays in English.
      // switchLocalePath would fall back to a parent page, which sent people
      // who opened /chat from KakaoTalk to the Korean home page.
      const path = splitLocale(pathname).path;
      if (!hasLocaleVersion(path, stored)) return;
      const target = switchLocalePath(path, stored);
      if (target !== pathname) router.replace(target + window.location.search + window.location.hash);
    } catch {
      // storage blocked: stay on the requested URL
    }
    // Runs once on first mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setLocale = (next: Locale) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore
    }
    if (next === locale) return;
    const target = switchLocalePath(splitLocale(pathname).path, next);
    startTransition(() => {
      router.push(target + window.location.search);
    });
  };

  return (
    <LocaleContext.Provider value={{ locale, setLocale, t: dictionary, isLoading }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
