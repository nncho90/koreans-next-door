"use client";

import Link from "@/components/LocaleLink";
import { useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/types";

type Copy = { title: string; body: string; home: string; retry: string };

const NOT_FOUND: Record<Locale, Copy> = {
  en: { title: "We couldn't find that page", body: "The link may be old, or the page may have moved.", home: "Back to home", retry: "Try again" },
  ko: { title: "페이지를 찾을 수 없어요", body: "주소가 바뀌었거나 없어진 페이지일 수 있어요.", home: "홈으로 가기", retry: "다시 시도" },
  ja: { title: "ページが見つかりません", body: "リンクが古いか、ページが移動した可能性があります。", home: "ホームに戻る", retry: "もう一度試す" },
  "zh-CN": { title: "找不到这个页面", body: "链接可能已过期，或者页面已被移动。", home: "返回首页", retry: "重试" },
  "zh-TW": { title: "找不到這個頁面", body: "連結可能已過期，或者頁面已被移動。", home: "返回首頁", retry: "重試" },
  pt: { title: "Não encontramos essa página", body: "O link pode ser antigo ou a página pode ter mudado de lugar.", home: "Voltar ao início", retry: "Tentar de novo" },
  es: { title: "No encontramos esa página", body: "Puede que el enlace sea antiguo o que la página se haya movido.", home: "Volver al inicio", retry: "Intentar de nuevo" },
};

const ERROR: Record<Locale, Pick<Copy, "title" | "body">> = {
  en: { title: "Something went wrong", body: "That one is on us. Trying again usually fixes it." },
  ko: { title: "문제가 생겼어요", body: "저희 쪽 오류예요. 다시 시도하면 대부분 해결돼요." },
  ja: { title: "問題が発生しました", body: "こちら側のエラーです。もう一度試すと、たいてい直ります。" },
  "zh-CN": { title: "出了点问题", body: "是我们这边的错误，重试一下通常就好了。" },
  "zh-TW": { title: "出了點問題", body: "是我們這邊的錯誤，重試一下通常就好了。" },
  pt: { title: "Algo deu errado", body: "O erro foi do nosso lado. Tentar de novo costuma resolver." },
  es: { title: "Algo salió mal", body: "El error fue nuestro. Volver a intentarlo suele arreglarlo." },
};

/** Shared body for the not-found and error pages. */
export default function StatusPage({ kind, onRetry }: { kind: "not-found" | "error"; onRetry?: () => void }) {
  const { locale } = useLocale();
  const base = NOT_FOUND[locale] ?? NOT_FOUND.en;
  const copy = kind === "error" ? { ...base, ...(ERROR[locale] ?? ERROR.en) } : base;

  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center bg-[#fafaf8] px-6 text-center">
      <p className="font-mono text-sm font-bold lowercase tracking-tight text-zinc-900">koreans next door</p>
      <h1 className="mt-6 max-w-xl text-4xl font-bold tracking-tight text-zinc-950 [text-wrap:balance] md:text-5xl">
        {copy.title}
      </h1>
      <p className="mt-4 max-w-md text-zinc-600 [text-wrap:pretty]">{copy.body}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-80"
          >
            {copy.retry}
          </button>
        )}
        <Link
          href="/"
          className={`rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-80 ${
            onRetry ? "border border-zinc-300 text-zinc-800" : "bg-zinc-950 text-white"
          }`}
        >
          {copy.home}
        </Link>
      </div>
    </main>
  );
}
