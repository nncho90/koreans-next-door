# 🏠 Koreans Next Door (KND)

## What is KND?

Koreans Next Door is a **community hospitality group** started by friends from Sigwang Church (Seoul). The mission: walk alongside internationals living in Korea so they feel at home in a foreign land.

- **Not a formal organization** — a group of locals from church
- **Not a religious program** — events are open to all faiths, backgrounds, walks of life
- **No hidden agendas** — just genuine hospitality
- Tagline: "Walking alongside you so we can all feel at home in a foreign land." (KO: "낯선 곳에서도 모두가 집처럼 지낼 수 있게, 곁에서 함께 걸어요."). Replaced "Come as a guest, stay as a neighbor." on 2026-10-28; Nelson felt it read as AI.

## Core Values
- Hospitality as the mechanism to make an unfamiliar city feel like home
- Welcoming the way they themselves wanted to be welcomed when living abroad
- Low-pressure, community-driven, figuring it out together

## Target Audience
Internationals living in or visiting Korea — expats, students, travelers — who feel the loneliness of not belonging.

## Events (so far)
| Type | Event |
|------|-------|
| 🥢 Cultural Exchange | Seollal 떡국 party (dumplings, Yut Nori); Chuseok songpyeon party, Sep 26 2026, co-hosted with Weave Suites Sunyu Parkside, ~60 people |
| ⛰️ Nature & Adventure | Night hike to 관악산 (Gwanaksan); day trips (Suwon fortress, museums) |
| 🗣️ Language Exchange | Saturday Game Night, last Saturday of the month; Wednesday afternoon study sessions |
| ☕ Casual Hangouts | Monday night dinners (12+), pickleball, board game cafe nights |

Website "Things we've done" section shows these as 3 category cards (holidays & culture, language & study, hangouts & play), copy in `lib/i18n/*.ts`.

## Assets & Files
- **Logo files:** `~/Desktop/Business/KND/logo.png`, `logo yellow.png`, `logo.psd`
- **Design source:** `~/Desktop/Business/KND/KND.psd`
- **Event photos:** `~/Desktop/Business/KND/2026_01_28 Language Exchange/` (60 photos), `2026_01_31 Language Exchange #2/`
- **Seollal party photo:** `~/Desktop/Business/KND/KND 떡국 파티.png`

## People
- Nelson (조남수) — involved in organizing; nelson@teuida.net
- Core members from Sigwang Church (이름/details TBD)

## Routing & languages (website)
- Every page lives under `app/[locale]/`. `proxy.ts` rewrites unprefixed URLs to `/en/...`, so English stays at `/guide/visa` and other locales are `/ko/guide/visa`, `/ja/...`, `/zh-CN/...`, `/zh-TW/...`, `/pt/...`, `/es/...`. `/en/...` 308s to the unprefixed URL. Never redirect by Accept-Language or IP.
- `lib/i18n/routing.ts` `ROUTE_LOCALES` decides which locales a page is indexed in (hreflang, canonical, sitemap). Unlisted paths are English only. Partly translated pages are served with noindex via `PARTIAL_LOCALES`.
- Pages start with `resolvePageLocale(params, PATH)` and use `pageMetadata` / `breadcrumbJsonLd` from `lib/i18n/seo.ts`. Internal links use `@/components/LocaleLink`, not `next/link`.

## Context
- KND is separate from Teuida's commercial products (KOEN, ENKO)
- It's a personal/community initiative, not a business
- Based in Seoul, Korea
- Early stage — community building, no formal structure yet

## Guidelines
> "Be loving and use common sense."

---

## 💬 Message Formatting Rule
NEVER use italics in messages I write for Nelson (Slack, email, KakaoTalk, iMessage, internal comms, any drafts he'll send). No `_text_` and no `*text*` (single asterisks render as italic in his Slack client, and email clients render markdown emphasis unpredictably). If emphasis is needed: UPPERCASE, put the phrase on its own line, or rely on plain prose. When in doubt, plain text only. Full rules: `~/.claude/CLAUDE.md`.
