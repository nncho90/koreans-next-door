"use client";

import { FormEvent, useState } from "react";
import type { ReactNode } from "react";
import { Copy, MagnifyingGlass } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/types";
import LocaleLink from "@/components/LocaleLink";

/** Link text from the guide section to the standalone tool page. */
const TOOL_LINK: Record<Locale, string> = {
  en: "Open the full Korean address converter, with apartment and form tips",
  ko: "영문주소 변환기 전체 페이지 열기 (동·호수, 해외직구 입력법 포함)",
  ja: "韓国住所の英語変換ページを開く（棟・号室、フォームの書き方つき）",
  "zh-CN": "打开完整的韩国地址英文转换器（含栋号室号和表格填写方法）",
  "zh-TW": "打開完整的韓國地址英文轉換器（含棟號室號和表單填寫方法）",
  pt: "Abrir o conversor completo, com dicas de apartamento e formulários",
  es: "Abrir el convertidor completo, con consejos de apartamento y formularios",
};

type AddressResult = {
  englishAddress: string;
  koreanAddress: string;
  lotAddress: string;
  postalCode: string;
};

type AddressStrings = {
  sectionLabel: string;
  heading: string;
  sub: string;
  tipTitle: string;
  tipBody: string;
  orderKo: string;
  orderEn: string;
  koreanLabel: string;
  englishLabel: string;
  postal: string;
  city: string;
  district: string;
  road: string;
  number: string;
  country: string;
  converterTitle: string;
  inputLabel: string;
  koreanResultLabel: string;
  placeholder: string;
  search: string;
  searching: string;
  sample: string;
  setup: string;
  noResults: string;
  source: string;
  copy: string;
  copied: string;
};

const STRINGS: Record<Locale, AddressStrings> = {
  en: {
    sectionLabel: "Korean addresses",
    heading: "That little (우) means postal code",
    sub: "Korean addresses start big and get smaller. English addresses usually flip the order.",
    tipTitle: "Use this pattern when forms ask for an English address",
    tipBody: "Move the building number before the road name, then add district, city, country, and postal code.",
    orderKo: "Korean order",
    orderEn: "English order",
    koreanLabel: "Sigwang Church example",
    englishLabel: "English mailing format",
    postal: "postal code",
    city: "city",
    district: "district",
    road: "road name",
    number: "building no.",
    country: "country",
    converterTitle: "Korean to English address converter",
    inputLabel: "Korean or English address",
    koreanResultLabel: "Korean address",
    placeholder: "서울 서대문구 독립문로 56",
    search: "Search",
    searching: "Searching",
    sample: "Try the sample address",
    setup: "Live lookup needs JUSO_CONFM_KEY on the server. The example still shows the format.",
    noResults: "No matching address found. Try a road-name address with city or district.",
    source: "Source: Korea Road Name Address English API",
    copy: "Copy",
    copied: "Copied",
  },
  ko: {
    sectionLabel: "한국 주소",
    heading: "주소 앞의 (우)는 우편번호 표시예요",
    sub: "한국 주소는 큰 지역에서 작은 정보로 내려갑니다. 영어 주소는 보통 순서가 반대로 바뀌어요.",
    tipTitle: "영문 주소 입력란에는 이렇게 바꾸면 됩니다",
    tipBody: "건물번호를 도로명 앞으로 옮긴 뒤 구, 시, 국가, 우편번호 순서로 적으세요.",
    orderKo: "한국어 순서",
    orderEn: "영어 순서",
    koreanLabel: "시광교회 예시",
    englishLabel: "영문 우편 형식",
    postal: "우편번호",
    city: "시",
    district: "구",
    road: "도로명",
    number: "건물번호",
    country: "국가",
    converterTitle: "한국어 주소 영문 변환기",
    inputLabel: "한국어 또는 영어 주소",
    koreanResultLabel: "한글 주소",
    placeholder: "서울 서대문구 독립문로 56",
    search: "검색",
    searching: "검색 중",
    sample: "예시 주소 넣기",
    setup: "실시간 조회에는 서버의 JUSO_CONFM_KEY가 필요합니다. 예시는 그대로 참고할 수 있어요.",
    noResults: "일치하는 주소가 없어요. 시/구를 포함한 도로명주소로 다시 검색해 보세요.",
    source: "출처: 도로명주소 영문 API",
    copy: "복사",
    copied: "복사됨",
  },
  ja: {
    sectionLabel: "韓国の住所",
    heading: "住所の前の（우）は郵便番号の印",
    sub: "韓国語の住所は大きい地域から小さい情報へ進みます。英語住所は多くの場合、順番を逆にします。",
    tipTitle: "英語住所フォームではこの形にします",
    tipBody: "建物番号を道路名の前へ移動して、区、市、国、郵便番号を続けます。",
    orderKo: "韓国語の順番",
    orderEn: "英語の順番",
    koreanLabel: "シグァン教会の例",
    englishLabel: "英語の郵送形式",
    postal: "郵便番号",
    city: "市",
    district: "区",
    road: "道路名",
    number: "建物番号",
    country: "国",
    converterTitle: "韓国語住所の英語変換",
    inputLabel: "韓国語または英語の住所",
    koreanResultLabel: "韓国語の住所",
    placeholder: "서울 서대문구 독립문로 56",
    search: "検索",
    searching: "検索中",
    sample: "例の住所を使う",
    setup: "ライブ検索にはサーバーのJUSO_CONFM_KEYが必要です。例はそのまま参考にできます。",
    noResults: "一致する住所がありません。市区を含む道路名住所で試してください。",
    source: "出典: 韓国道路名住所英語API",
    copy: "コピー",
    copied: "コピー済み",
  },
  "zh-CN": {
    sectionLabel: "韩国地址",
    heading: "地址前的（우）表示邮政编码",
    sub: "韩文地址从大区域写到小细节。英文地址通常会把顺序反过来。",
    tipTitle: "填写英文地址表单时可以这样转换",
    tipBody: "把建筑号码放到道路名之前，然后写区、市、国家、邮编。",
    orderKo: "韩文顺序",
    orderEn: "英文顺序",
    koreanLabel: "Sigwang Church 示例",
    englishLabel: "英文邮寄格式",
    postal: "邮编",
    city: "城市",
    district: "区",
    road: "道路名",
    number: "建筑号",
    country: "国家",
    converterTitle: "韩文地址转英文",
    inputLabel: "韩文或英文地址",
    koreanResultLabel: "韩文地址",
    placeholder: "서울 서대문구 독립문로 56",
    search: "搜索",
    searching: "搜索中",
    sample: "使用示例地址",
    setup: "实时查询需要服务器上的 JUSO_CONFM_KEY。上方示例仍可用于理解格式。",
    noResults: "没有找到匹配地址。请尝试包含市或区的道路名地址。",
    source: "来源：韩国道路名地址英文 API",
    copy: "复制",
    copied: "已复制",
  },
  "zh-TW": {
    sectionLabel: "韓國地址",
    heading: "地址前的（우）表示郵遞區號",
    sub: "韓文地址從大區域寫到小細節。英文地址通常會把順序反過來。",
    tipTitle: "填英文地址表單時可以這樣轉換",
    tipBody: "把建物號碼放到道路名前面，接著寫區、市、國家、郵遞區號。",
    orderKo: "韓文順序",
    orderEn: "英文順序",
    koreanLabel: "Sigwang Church 範例",
    englishLabel: "英文郵寄格式",
    postal: "郵遞區號",
    city: "城市",
    district: "區",
    road: "道路名",
    number: "建物號碼",
    country: "國家",
    converterTitle: "韓文地址轉英文",
    inputLabel: "韓文或英文地址",
    koreanResultLabel: "韓文地址",
    placeholder: "서울 서대문구 독립문로 56",
    search: "搜尋",
    searching: "搜尋中",
    sample: "使用範例地址",
    setup: "即時查詢需要伺服器上的 JUSO_CONFM_KEY。上方範例仍可用來理解格式。",
    noResults: "找不到符合的地址。請嘗試包含市或區的道路名地址。",
    source: "來源：韓國道路名地址英文 API",
    copy: "複製",
    copied: "已複製",
  },
  pt: {
    sectionLabel: "Endereços coreanos",
    heading: "O pequeno (우) indica o código postal",
    sub: "Endereços coreanos começam pela área maior e ficam mais específicos. Em inglês, a ordem geralmente muda.",
    tipTitle: "Use este padrão em formulários que pedem endereço em inglês",
    tipBody: "Coloque o número do prédio antes da rua e depois adicione distrito, cidade, país e código postal.",
    orderKo: "Ordem em coreano",
    orderEn: "Ordem em inglês",
    koreanLabel: "Exemplo da Sigwang Church",
    englishLabel: "Formato postal em inglês",
    postal: "código postal",
    city: "cidade",
    district: "distrito",
    road: "nome da rua",
    number: "nº do prédio",
    country: "país",
    converterTitle: "Conversor de endereço coreano para inglês",
    inputLabel: "Endereço em coreano ou inglês",
    koreanResultLabel: "Endereço em coreano",
    placeholder: "서울 서대문구 독립문로 56",
    search: "Buscar",
    searching: "Buscando",
    sample: "Usar endereço de exemplo",
    setup: "A busca ao vivo precisa de JUSO_CONFM_KEY no servidor. O exemplo ainda mostra o formato.",
    noResults: "Nenhum endereço encontrado. Tente um endereço de rua com cidade ou distrito.",
    source: "Fonte: API coreana de endereço em inglês",
    copy: "Copiar",
    copied: "Copiado",
  },
  es: {
    sectionLabel: "Direcciones coreanas",
    heading: "El pequeño (우) indica el código postal",
    sub: "Las direcciones coreanas van de lo más grande a lo más específico. En inglés, normalmente se invierte el orden.",
    tipTitle: "Usa este patrón cuando un formulario pida la dirección en inglés",
    tipBody: "Mueve el número del edificio antes del nombre de la calle y luego agrega distrito, ciudad, país y código postal.",
    orderKo: "Orden en coreano",
    orderEn: "Orden en inglés",
    koreanLabel: "Ejemplo de Sigwang Church",
    englishLabel: "Formato postal en inglés",
    postal: "código postal",
    city: "ciudad",
    district: "distrito",
    road: "nombre de calle",
    number: "nº de edificio",
    country: "país",
    converterTitle: "Convertidor de dirección coreana a inglés",
    inputLabel: "Dirección en coreano o inglés",
    koreanResultLabel: "Dirección en coreano",
    placeholder: "서울 서대문구 독립문로 56",
    search: "Buscar",
    searching: "Buscando",
    sample: "Usar dirección de ejemplo",
    setup: "La búsqueda en vivo necesita JUSO_CONFM_KEY en el servidor. El ejemplo sigue mostrando el formato.",
    noResults: "No se encontró una dirección. Prueba con una dirección vial que incluya ciudad o distrito.",
    source: "Fuente: API coreana de direcciones en inglés",
    copy: "Copiar",
    copied: "Copiado",
  },
};

const SAMPLE_KOREAN_ADDRESS = "서울시 서대문구 독립문로 56";
const SAMPLE_ENGLISH_ADDRESS =
  "56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745";

const COLORS = {
  label: "bg-orange-50 text-zinc-950",
  city: "text-red-500",
  district: "text-orange-400",
  road: "text-amber-400",
  number: "text-green-600",
  floor: "text-blue-500",
  building: "text-fuchsia-600",
  postal: "text-zinc-950",
  country: "text-zinc-700",
};

function Part({
  children,
  color,
}: {
  children: ReactNode;
  color: keyof typeof COLORS;
}) {
  return (
    <span className={`font-medium ${COLORS[color]}`}>
      {children}
    </span>
  );
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formatEnglishAddress(result: AddressResult) {
  const postalCode = result.postalCode.trim();
  const postalPattern = postalCode
    ? new RegExp(`\\b${escapeRegExp(postalCode)}\\b`, "g")
    : null;
  const parts = result.englishAddress
    .split(",")
    .map((part) => (postalPattern ? part.replace(postalPattern, "") : part))
    .map((part) => part.trim())
    .filter(Boolean);

  const hasCountry = parts.some((part) => /korea/i.test(part));
  const fullParts = hasCountry ? parts : [...parts, "Republic of Korea"];

  if (postalCode) {
    fullParts.push(postalCode);
  }

  return fullParts.join(", ");
}

export default function KoreanAddressGuide({ toolLink = false }: { toolLink?: boolean }) {
  const { locale } = useLocale();
  const s = STRINGS[locale] ?? STRINGS.en;
  const [query, setQuery] = useState(SAMPLE_KOREAN_ADDRESS);
  const [results, setResults] = useState<AddressResult[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState("");

  async function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;

    setStatus("loading");
    setMessage("");
    setResults([]);

    try {
      const res = await fetch(`/api/address/english?q=${encodeURIComponent(trimmed)}`);
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data?.setup ?? data?.error ?? s.noResults);
        return;
      }

      setResults(Array.isArray(data.items) ? data.items : []);
      setStatus("idle");
      setMessage(data.items?.length ? "" : s.noResults);
    } catch {
      setStatus("error");
      setMessage(s.noResults);
    }
  }

  async function copyAddress(address: string) {
    if (!navigator.clipboard) return;
    await navigator.clipboard.writeText(address);
    setCopied(address);
    window.setTimeout(() => setCopied(""), 1600);
  }

  return (
    <section id="address" className="bg-white px-6 py-16 md:px-10">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#ffd966]">
          {s.sectionLabel}
        </p>
        <h2 className="mb-3 text-3xl font-bold text-zinc-950 md:text-4xl">
          {s.heading}
        </h2>
        <p className={`${toolLink ? "mb-4" : "mb-10"} max-w-2xl text-zinc-500`}>{s.sub}</p>
        {toolLink && (
          <p className="mb-10">
            <LocaleLink
              href="/tools/address"
              className="text-sm font-semibold text-zinc-950 underline underline-offset-4 hover:text-zinc-600"
            >
              {TOOL_LINK[locale] ?? TOOL_LINK.en} →
            </LocaleLink>
          </p>
        )}

        <div className="flex flex-col gap-6">
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm md:p-6"
          >
            <h3 className="text-lg font-bold text-zinc-950">
              {s.converterTitle}
            </h3>

            <form className="mt-5 space-y-3" onSubmit={submitSearch}>
              <label
                htmlFor="korean-address-search"
                className="block text-xs font-semibold uppercase tracking-widest text-zinc-400"
              >
                {s.inputLabel}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="korean-address-search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={s.placeholder}
                  className="min-h-11 flex-1 rounded-lg border border-zinc-200 bg-zinc-50 px-3 text-sm text-zinc-950 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-zinc-950 px-4 text-sm font-semibold text-white transition-colors hover:bg-zinc-800 disabled:cursor-wait disabled:bg-zinc-400"
                >
                  <MagnifyingGlass size={16} weight="bold" aria-hidden />
                  {status === "loading" ? s.searching : s.search}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setQuery(SAMPLE_KOREAN_ADDRESS)}
                className="text-sm font-medium text-zinc-500 underline-offset-4 hover:text-zinc-950 hover:underline"
              >
                {s.sample}
              </button>
            </form>

            <div className="mt-5 space-y-3" aria-live="polite">
              {message && (
                <p
                  className={`rounded-lg px-3 py-2 text-sm ${
                    status === "error"
                      ? "bg-amber-50 text-amber-900"
                      : "bg-zinc-50 text-zinc-500"
                  }`}
                >
                  {message}
                </p>
              )}

              {results.length === 0 && status === "idle" && !message && (
                <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4">
                  <p className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
                    {s.englishLabel}
                  </p>
                  <p className="mt-2 text-sm font-semibold leading-6 text-zinc-950">
                    {SAMPLE_ENGLISH_ADDRESS}
                  </p>
                </div>
              )}

              {results.map((result) => {
                const formattedAddress = formatEnglishAddress(result);
                return (
                  <div
                    key={`${result.englishAddress}-${result.postalCode}`}
                    className="rounded-xl border border-zinc-200 bg-zinc-50 p-4"
                  >
                    {[
                      { label: s.englishLabel, text: formattedAddress },
                      { label: s.koreanResultLabel, text: result.koreanAddress || result.lotAddress },
                    ]
                      .filter((row) => row.text)
                      .map((row, i) => (
                        <div key={row.label} className={i > 0 ? "mt-4 border-t border-zinc-200 pt-4" : ""}>
                          <p className="text-xs font-semibold text-zinc-400">{row.label}</p>
                          <p className="mt-1 text-sm font-bold leading-6 text-zinc-950">{row.text}</p>
                          <button
                            type="button"
                            onClick={() => copyAddress(row.text)}
                            className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-600 transition-colors hover:border-zinc-300 hover:text-zinc-950"
                          >
                            <Copy size={14} weight="bold" aria-hidden />
                            {copied === row.text ? s.copied : s.copy}
                          </button>
                        </div>
                      ))}
                  </div>
                );
              })}
            </div>

            <p className="mt-4 text-xs leading-5 text-zinc-400">{s.source}</p>
          </motion.article>

          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-zinc-200 bg-[#fafaf8] p-5 md:p-6"
          >
            <div className="mb-5 flex flex-col gap-2 border-b border-zinc-200 pb-5">
              <h3 className="text-lg font-bold text-zinc-950">{s.tipTitle}</h3>
              <p className="text-sm leading-6 text-zinc-500">{s.tipBody}</p>
            </div>

            <div className="space-y-5">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {s.koreanLabel} · {s.orderKo}
                </p>
                <p className="overflow-x-auto whitespace-nowrap rounded-xl bg-white p-4 text-2xl leading-10 text-zinc-950">
                  <Part color="label">도로명주소</Part>{" "}
                  <Part color="city">
                    서울특별시
                  </Part>
                  ,{" "}
                  <Part color="district">
                    서대문구
                  </Part>
                  ,{" "}
                  <Part color="road">
                    독립문로
                  </Part>{" "}
                  <Part color="number">
                    56
                  </Part>
                  ,{" "}
                  <Part color="postal">
                    (우)03745
                  </Part>
                </p>
              </div>

              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400">
                  {s.englishLabel} · {s.orderEn}
                </p>
                <p className="overflow-x-auto whitespace-nowrap rounded-xl bg-white p-4 text-2xl leading-10 text-zinc-950">
                  <Part color="label">Road-name address</Part>{" "}
                  <Part color="number">
                    56
                  </Part>{" "}
                  <Part color="road">
                    Dongnimmun-ro
                  </Part>
                  ,{" "}
                  <Part color="district">
                    Seodaemun-gu
                  </Part>
                  ,{" "}
                  <Part color="city">
                    Seoul
                  </Part>
                  ,{" "}
                  <Part color="country">
                    Republic of Korea
                  </Part>
                  ,{" "}
                  <Part color="postal">
                    03745
                  </Part>
                </p>
              </div>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
