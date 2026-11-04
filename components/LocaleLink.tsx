"use client";

import NextLink from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/lib/i18n";
import { localizeHref } from "@/lib/i18n/routing";

type Props = ComponentProps<typeof NextLink>;

/**
 * next/link that keeps visitors in their language: on /ko/... pages an
 * internal href like "/guide/visa" becomes "/ko/guide/visa". Pages without a
 * version in the current locale (see ROUTE_LOCALES) stay on the English URL.
 */
export default function LocaleLink({ href, ...rest }: Props) {
  const { locale } = useLocale();
  const localized = typeof href === "string" ? localizeHref(href, locale) : href;
  return <NextLink href={localized} {...rest} />;
}
