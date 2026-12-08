import type { Locale } from "./i18n/types";

/**
 * Copy for /tools/address in every locale. The page metadata, the visible
 * hero and FAQ, and the FAQPage JSON-LD all read from here, so the markup
 * and the page never drift apart.
 *
 * Facts checked Dec 2026: 5-digit postal codes since Aug 1, 2015; road-name
 * addresses official since 2014; the Juso English API accepts lot-number
 * searches and returns the road-name version.
 */

export type AddressFaq = { q: string; a: string };

export type AddressToolCopy = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  faqEyebrow: string;
  faqHeading: string;
  faqIntro: string;
  faqs: AddressFaq[];
};

export const ADDRESS_TOOL_COPY: Record<Locale, AddressToolCopy> = {
  en: {
    title: "Korean Address to English Converter & Format Guide",
    description:
      "Convert a Korean address to English, or an English address back to Korean, in the official format with postal code. Plus apartment dong and ho, and foreign form tips.",
    eyebrow: "Tools",
    h1: "Korean address to English converter",
    lead: "Paste a Korean address to get the official English format and postal code. It works the other way too: paste an English address to get it in Korean.",
    faqEyebrow: "FAQ",
    faqHeading: "Korean address format in English",
    faqIntro: "Apartment numbers, form fields and postal codes, answered with one example address.",
    faqs: [
      {
        q: "What is the Korean address format in English?",
        a: "Flip the Korean order. Korean addresses go from big to small (city, district, road, number). English goes from small to big: apartment details, building number, road name, district, city, country, then postal code. Example: 56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745.",
      },
      {
        q: "Where do the apartment dong and ho numbers go?",
        a: "Put them first, before the building number: 101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul. Dong is the apartment building and ho is your unit, so 1203-ho is usually on the 12th floor. Writing 101-dong 1203-ho is clearer to couriers than shortening it to 101-1203.",
      },
      {
        q: "How do I fill in Address line 1, City and ZIP on a foreign website?",
        a: "Address line 1: building number and road (56 Dongnimmun-ro). Address line 2: apartment and district (101-dong 1203-ho, Seodaemun-gu). City: Seoul. State or province: Seoul. ZIP or postal code: 03745. Country: South Korea. Outside Seoul, use the city for City (Suwon-si) and the province for State (Gyeonggi-do).",
      },
      {
        q: "What does (우) mean, and is my 6-digit postal code still valid?",
        a: "(우) is short for 우편번호, postal code. Korea switched to 5-digit postal codes on August 1, 2015, so an old 6-digit code like 120-xxx is out of date. Search your address above to get the current one.",
      },
      {
        q: "Should I use the road-name address or the lot-number (지번) address?",
        a: "Use the road-name address (도로명주소), Korea's official system since 2014. Older contracts and some apps still show the lot-number address, such as 연희동 90-1. You can search with either one, and the converter returns the road-name version in English.",
      },
      {
        q: "Can I convert an English address back to Korean?",
        a: "Yes. Paste the English address, such as 56 Dongnimmun-ro, Seodaemun-gu, Seoul, and the result shows the Korean version too: 서울특별시 서대문구 독립문로 56. Handy for taxi drivers, delivery apps and Korean forms.",
      },
      {
        q: "Is this free, and where do the results come from?",
        a: "It is free and needs no sign-up. Results come from Korea's official road-name address database (juso.go.kr), run by the Ministry of the Interior and Safety.",
      },
    ],
  },
  ko: {
    title: "영문주소·영어주소 변환기: 도로명주소 영어로 바꾸기",
    description:
      "한국 주소를 붙여 넣으면 공식 영문주소(영어 주소)와 우편번호를 바로 알려드려요. 영어 주소를 한글로 바꾸는 것도 돼요. 아파트 동·호수와 해외직구 입력란 채우는 법도 정리했어요.",
    eyebrow: "도구",
    h1: "영문주소 변환기",
    lead: "도로명주소나 지번주소를 붙여 넣으면 영어 주소와 우편번호를 알려드려요. 영어 주소를 넣으면 한글 주소로도 바꿔 드려요.",
    faqEyebrow: "질문",
    faqHeading: "영문주소 표기법, 자주 묻는 것",
    faqIntro: "동·호수, 해외 사이트 입력란, 우편번호를 예시 주소 하나로 정리했어요.",
    faqs: [
      {
        q: "한국 주소는 영어로 어떻게 쓰나요?",
        a: "순서를 뒤집으면 돼요. 한국 주소는 큰 단위부터(시, 구, 도로명, 건물번호), 영문주소는 작은 단위부터 씁니다. 동·호수, 건물번호, 도로명, 구, 시, 국가, 우편번호 순이에요. 예: 56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745",
      },
      {
        q: "아파트 동·호수는 어디에 쓰나요?",
        a: "건물번호 앞, 맨 처음에 씁니다. 예: 101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul. 101-1203처럼 줄여 쓰는 것보다 101-dong 1203-ho로 풀어 쓰는 편이 배송 기사님이 알아보기 쉬워요.",
      },
      {
        q: "해외직구 사이트의 Address line 1, City, ZIP에는 뭘 넣나요?",
        a: "Address line 1에는 건물번호와 도로명(56 Dongnimmun-ro), Address line 2에는 동·호수와 구(101-dong 1203-ho, Seodaemun-gu)를 넣어요. City와 State는 Seoul, ZIP은 우편번호 03745, Country는 South Korea예요. 서울 밖이라면 City에 시(Suwon-si), State에 도(Gyeonggi-do)를 넣으면 됩니다.",
      },
      {
        q: "(우)는 무슨 뜻이고, 6자리 우편번호도 쓸 수 있나요?",
        a: "(우)는 우편번호라는 뜻이에요. 2015년 8월 1일부터 우편번호가 5자리로 바뀌어서 120-xxx 같은 6자리 번호는 더 이상 쓰지 않아요. 위에서 주소를 검색하면 지금 우편번호가 나와요.",
      },
      {
        q: "도로명주소와 지번주소 중 무엇을 써야 하나요?",
        a: "도로명주소를 쓰세요. 2014년부터 한국의 공식 주소 체계예요. 오래된 계약서나 일부 앱에는 연희동 90-1 같은 지번주소가 남아 있는데, 어느 쪽으로 검색해도 영문 도로명주소로 바꿔 드려요.",
      },
      {
        q: "영어 주소를 한글 주소로 바꿀 수도 있나요?",
        a: "네. 56 Dongnimmun-ro, Seodaemun-gu, Seoul처럼 영어 주소를 넣으면 한글 주소(서울특별시 서대문구 독립문로 56)도 함께 보여 드려요. 외국인 친구가 영어 주소만 알려 줬을 때 쓰기 좋아요.",
      },
      {
        q: "무료인가요? 결과는 어디서 가져오나요?",
        a: "무료이고 가입도 필요 없어요. 행정안전부가 운영하는 도로명주소 안내시스템(juso.go.kr)의 공식 자료를 씁니다.",
      },
    ],
  },
  ja: {
    title: "韓国の住所を英語表記に変換（無料）",
    description:
      "韓国の住所を貼り付けるだけで、公式の英語表記と郵便番号がわかります。マンションの棟・号室の書き方や、海外サイトの住所欄の埋め方もまとめました。",
    eyebrow: "ツール",
    h1: "韓国の住所を英語表記に変換",
    lead: "韓国の住所を貼り付けると、公式の英語表記と郵便番号が出ます。英語の住所を入れれば、韓国語の住所もわかります。",
    faqEyebrow: "よくある質問",
    faqHeading: "韓国の住所を英語で書くとき",
    faqIntro: "棟・号室、フォームの入力欄、郵便番号を、ひとつの例でまとめました。",
    faqs: [
      {
        q: "韓国の住所は英語でどう書きますか？",
        a: "順番を逆にします。韓国語の住所は大きい単位から（市、区、道路名、建物番号）、英語は小さい単位から書きます。棟・号室、建物番号、道路名、区、市、国、郵便番号の順です。例：56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745",
      },
      {
        q: "マンションの棟（dong）と号室（ho）はどこに書きますか？",
        a: "建物番号の前、いちばん最初に書きます。例：101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul。dongは棟、hoは部屋番号で、1203-hoはふつう12階です。101-1203と略すより、101-dong 1203-hoと書くほうが配達員に伝わりやすいです。",
      },
      {
        q: "海外サイトのAddress line 1、City、ZIPには何を入れますか？",
        a: "Address line 1は建物番号と道路名（56 Dongnimmun-ro）、Address line 2は棟・号室と区（101-dong 1203-ho, Seodaemun-gu）。CityとStateはSeoul、ZIPは郵便番号の03745、CountryはSouth Koreaです。ソウル以外なら、Cityに市（Suwon-si）、Stateに道（Gyeonggi-do）を入れます。",
      },
      {
        q: "（우）の意味は？6桁の郵便番号はまだ使えますか？",
        a: "（우）は우편번호、つまり郵便番号の印です。2015年8月1日に郵便番号が5桁に変わったので、120-xxxのような6桁の番号はもう古いです。上で住所を検索すると、今の番号が出ます。",
      },
      {
        q: "道路名住所と地番住所、どちらを使えばいいですか？",
        a: "道路名住所（도로명주소）を使ってください。2014年から韓国の公式な住所です。古い契約書や一部のアプリには연희동 90-1のような地番住所が残っていますが、どちらで検索しても英語の道路名住所に変換します。",
      },
      {
        q: "英語の住所を韓国語に戻せますか？",
        a: "はい。56 Dongnimmun-ro, Seodaemun-gu, Seoulのように英語の住所を入れると、韓国語の住所（서울특별시 서대문구 독립문로 56）も表示されます。タクシーや配達アプリ、韓国語のフォームに便利です。",
      },
      {
        q: "無料ですか？結果はどこから来ていますか？",
        a: "無料で、登録もいりません。韓国の行政安全部が運営する道路名住所の公式データベース（juso.go.kr）を使っています。",
      },
    ],
  },
  "zh-CN": {
    title: "韩国地址英文转换器（免费）",
    description:
      "粘贴韩国地址，即可得到官方英文写法和邮政编码。还整理了公寓栋号、室号的写法，以及海外网站地址栏怎么填。",
    eyebrow: "工具",
    h1: "韩国地址英文转换器",
    lead: "粘贴韩国地址，即可得到官方英文格式和邮政编码。反过来也可以：输入英文地址，就能得到韩文地址。",
    faqEyebrow: "常见问题",
    faqHeading: "用英文写韩国地址",
    faqIntro: "栋号室号、表格栏位和邮政编码，用一个示例地址讲清楚。",
    faqs: [
      {
        q: "韩国地址用英文怎么写？",
        a: "把顺序倒过来。韩文地址从大到小写（市、区、道路名、门牌号），英文从小到大写：栋号室号、门牌号、道路名、区、市、国家，最后是邮政编码。例如：56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745",
      },
      {
        q: "公寓的栋号（dong）和室号（ho）写在哪里？",
        a: "写在最前面，门牌号之前。例如：101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul。dong 是楼栋，ho 是房号，1203-ho 一般在 12 楼。写成 101-dong 1203-ho 比缩写成 101-1203 更容易让快递员看懂。",
      },
      {
        q: "海外网站的 Address line 1、City、ZIP 怎么填？",
        a: "Address line 1 填门牌号和道路名（56 Dongnimmun-ro），Address line 2 填栋号室号和区（101-dong 1203-ho, Seodaemun-gu）。City 和 State 填 Seoul，ZIP 填邮编 03745，Country 填 South Korea。不在首尔的话，City 填市（Suwon-si），State 填道（Gyeonggi-do）。",
      },
      {
        q: "（우）是什么意思？6 位邮编还能用吗？",
        a: "（우）是우편번호的缩写，也就是邮政编码。韩国从 2015 年 8 月 1 日起改用 5 位邮编，像 120-xxx 这样的 6 位邮编已经过时。在上面搜索地址就能得到现在的邮编。",
      },
      {
        q: "该用道路名地址还是地番地址？",
        a: "用道路名地址（도로명주소），它从 2014 年起是韩国的官方地址。旧合同和一些 App 上还会显示地番地址，比如 연희동 90-1。用哪一种搜索都可以，转换器会给出英文的道路名地址。",
      },
      {
        q: "能把英文地址转回韩文吗？",
        a: "可以。输入英文地址，比如 56 Dongnimmun-ro, Seodaemun-gu, Seoul，结果会同时显示韩文地址：서울특별시 서대문구 독립문로 56。给出租车司机看、填外卖 App 或韩文表格都很方便。",
      },
      {
        q: "免费吗？结果来自哪里？",
        a: "免费，不用注册。结果来自韩国行政安全部运营的官方道路名地址数据库（juso.go.kr）。",
      },
    ],
  },
  "zh-TW": {
    title: "韓國地址英文轉換器（免費）",
    description:
      "貼上韓國地址，就能取得官方英文寫法與郵遞區號。也整理了公寓棟號、室號的寫法，以及國外網站地址欄怎麼填。",
    eyebrow: "工具",
    h1: "韓國地址英文轉換器",
    lead: "貼上韓國地址，就能取得官方英文格式與郵遞區號。反過來也行：輸入英文地址，就能得到韓文地址。",
    faqEyebrow: "常見問題",
    faqHeading: "用英文寫韓國地址",
    faqIntro: "棟號室號、表單欄位和郵遞區號，用一個範例地址說明。",
    faqs: [
      {
        q: "韓國地址用英文怎麼寫？",
        a: "把順序倒過來。韓文地址由大到小寫（市、區、道路名、門牌號），英文由小到大寫：棟號室號、門牌號、道路名、區、市、國家，最後是郵遞區號。例如：56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745",
      },
      {
        q: "公寓的棟號（dong）和室號（ho）寫在哪裡？",
        a: "寫在最前面，門牌號之前。例如：101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul。dong 是樓棟，ho 是房號，1203-ho 通常在 12 樓。寫成 101-dong 1203-ho 比縮寫成 101-1203 更容易讓快遞員看懂。",
      },
      {
        q: "國外網站的 Address line 1、City、ZIP 怎麼填？",
        a: "Address line 1 填門牌號和道路名（56 Dongnimmun-ro），Address line 2 填棟號室號和區（101-dong 1203-ho, Seodaemun-gu）。City 和 State 填 Seoul，ZIP 填郵遞區號 03745，Country 填 South Korea。不在首爾的話，City 填市（Suwon-si），State 填道（Gyeonggi-do）。",
      },
      {
        q: "（우）是什麼意思？6 碼郵遞區號還能用嗎？",
        a: "（우）是우편번호的縮寫，也就是郵遞區號。韓國從 2015 年 8 月 1 日起改用 5 碼郵遞區號，像 120-xxx 這樣的 6 碼號碼已經過時。在上面搜尋地址就能拿到現在的號碼。",
      },
      {
        q: "該用道路名地址還是地番地址？",
        a: "用道路名地址（도로명주소），它從 2014 年起是韓國的官方地址。舊合約和一些 App 上還會顯示地番地址，例如 연희동 90-1。用哪一種搜尋都可以，轉換器會給出英文的道路名地址。",
      },
      {
        q: "能把英文地址轉回韓文嗎？",
        a: "可以。輸入英文地址，例如 56 Dongnimmun-ro, Seodaemun-gu, Seoul，結果會同時顯示韓文地址：서울특별시 서대문구 독립문로 56。給計程車司機看、填外送 App 或韓文表單都很方便。",
      },
      {
        q: "免費嗎？結果來自哪裡？",
        a: "免費，不用註冊。結果來自韓國行政安全部營運的官方道路名地址資料庫（juso.go.kr）。",
      },
    ],
  },
  pt: {
    title: "Endereço coreano em inglês: conversor grátis",
    description:
      "Cole um endereço coreano e receba a versão oficial em inglês com o código postal. Veja onde vão os números dong e ho do apartamento e como preencher formulários estrangeiros.",
    eyebrow: "Ferramentas",
    h1: "Conversor de endereço coreano para inglês",
    lead: "Cole um endereço coreano e receba o formato oficial em inglês com o código postal. Também funciona ao contrário: cole um endereço em inglês e veja em coreano.",
    faqEyebrow: "Perguntas",
    faqHeading: "Formato de endereço coreano em inglês",
    faqIntro: "Número do apartamento, campos de formulário e código postal, com um único endereço de exemplo.",
    faqs: [
      {
        q: "Como escrevo um endereço coreano em inglês?",
        a: "Inverta a ordem. Em coreano o endereço vai do maior para o menor (cidade, distrito, rua, número). Em inglês vai do menor para o maior: apartamento, número do prédio, rua, distrito, cidade, país e código postal. Exemplo: 56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745.",
      },
      {
        q: "Onde entram os números dong e ho do apartamento?",
        a: "No começo, antes do número do prédio: 101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul. Dong é o bloco e ho é a unidade, então 1203-ho costuma ficar no 12º andar. Escrever 101-dong 1203-ho é mais claro para o entregador do que abreviar para 101-1203.",
      },
      {
        q: "O que coloco em Address line 1, City e ZIP num site estrangeiro?",
        a: "Address line 1: número do prédio e rua (56 Dongnimmun-ro). Address line 2: apartamento e distrito (101-dong 1203-ho, Seodaemun-gu). City e State: Seoul. ZIP: o código postal, 03745. Country: South Korea. Fora de Seul, use a cidade em City (Suwon-si) e a província em State (Gyeonggi-do).",
      },
      {
        q: "O que significa (우), e meu código postal de 6 dígitos ainda vale?",
        a: "(우) é a abreviação de 우편번호, código postal. A Coreia passou a usar códigos de 5 dígitos em 1º de agosto de 2015, então um código antigo como 120-xxx está desatualizado. Busque seu endereço acima para ver o atual.",
      },
      {
        q: "Uso o endereço por nome de rua ou o endereço por lote (지번)?",
        a: "Use o endereço por nome de rua (도로명주소), o sistema oficial da Coreia desde 2014. Contratos antigos e alguns apps ainda mostram o endereço por lote, como 연희동 90-1. Você pode buscar com qualquer um, e o conversor devolve a versão por nome de rua em inglês.",
      },
      {
        q: "Posso converter um endereço em inglês para coreano?",
        a: "Sim. Cole o endereço em inglês, como 56 Dongnimmun-ro, Seodaemun-gu, Seoul, e o resultado mostra também a versão em coreano: 서울특별시 서대문구 독립문로 56. Útil para taxistas, apps de entrega e formulários coreanos.",
      },
      {
        q: "É grátis? De onde vêm os resultados?",
        a: "É grátis e não precisa de cadastro. Os resultados vêm da base oficial de endereços da Coreia (juso.go.kr), mantida pelo Ministério do Interior e Segurança.",
      },
    ],
  },
  es: {
    title: "Dirección coreana en inglés: convertidor gratis",
    description:
      "Pega una dirección coreana y obtén la versión oficial en inglés con el código postal. También dónde van los números dong y ho del apartamento y cómo llenar formularios extranjeros.",
    eyebrow: "Herramientas",
    h1: "Convertidor de dirección coreana a inglés",
    lead: "Pega una dirección coreana y obtén el formato oficial en inglés con el código postal. También funciona al revés: pega una dirección en inglés y obtenla en coreano.",
    faqEyebrow: "Preguntas",
    faqHeading: "Formato de dirección coreana en inglés",
    faqIntro: "Número de apartamento, campos de formulario y código postal, con una sola dirección de ejemplo.",
    faqs: [
      {
        q: "¿Cómo escribo una dirección coreana en inglés?",
        a: "Invierte el orden. En coreano la dirección va de lo grande a lo pequeño (ciudad, distrito, calle, número). En inglés va de lo pequeño a lo grande: apartamento, número del edificio, calle, distrito, ciudad, país y código postal. Ejemplo: 56 Dongnimmun-ro, Seodaemun-gu, Seoul, Republic of Korea, 03745.",
      },
      {
        q: "¿Dónde van los números dong y ho del apartamento?",
        a: "Al principio, antes del número del edificio: 101-dong 1203-ho, 56 Dongnimmun-ro, Seodaemun-gu, Seoul. Dong es el bloque y ho es la unidad, así que 1203-ho suele estar en el piso 12. Escribir 101-dong 1203-ho es más claro para el repartidor que abreviarlo como 101-1203.",
      },
      {
        q: "¿Qué pongo en Address line 1, City y ZIP en una web extranjera?",
        a: "Address line 1: número del edificio y calle (56 Dongnimmun-ro). Address line 2: apartamento y distrito (101-dong 1203-ho, Seodaemun-gu). City y State: Seoul. ZIP: el código postal, 03745. Country: South Korea. Fuera de Seúl, pon la ciudad en City (Suwon-si) y la provincia en State (Gyeonggi-do).",
      },
      {
        q: "¿Qué significa (우) y sigue valiendo mi código postal de 6 dígitos?",
        a: "(우) es la abreviatura de 우편번호, código postal. Corea pasó a códigos de 5 dígitos el 1 de agosto de 2015, así que un código antiguo como 120-xxx ya no está vigente. Busca tu dirección arriba para ver el actual.",
      },
      {
        q: "¿Uso la dirección por nombre de calle o la dirección por lote (지번)?",
        a: "Usa la dirección por nombre de calle (도로명주소), el sistema oficial de Corea desde 2014. Los contratos antiguos y algunas apps todavía muestran la dirección por lote, como 연희동 90-1. Puedes buscar con cualquiera de las dos y el convertidor devuelve la versión por nombre de calle en inglés.",
      },
      {
        q: "¿Puedo convertir una dirección en inglés a coreano?",
        a: "Sí. Pega la dirección en inglés, como 56 Dongnimmun-ro, Seodaemun-gu, Seoul, y el resultado muestra también la versión en coreano: 서울특별시 서대문구 독립문로 56. Útil para taxistas, apps de reparto y formularios coreanos.",
      },
      {
        q: "¿Es gratis? ¿De dónde salen los resultados?",
        a: "Es gratis y no pide registro. Los resultados vienen de la base oficial de direcciones de Corea (juso.go.kr), a cargo del Ministerio del Interior y Seguridad.",
      },
    ],
  },
};

export function addressToolCopy(locale: Locale): AddressToolCopy {
  return ADDRESS_TOOL_COPY[locale] ?? ADDRESS_TOOL_COPY.en;
}
