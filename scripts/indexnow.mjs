#!/usr/bin/env node
// Ping IndexNow (Bing, Naver, Yandex, Seznam...) with every URL in the live sitemap.
// Run after a production deploy: `npm run indexnow`.
// Optional: SITE=https://koreansnextdoor.com npm run indexnow

import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = (process.env.SITE ?? "https://koreansnextdoor.com").replace(/\/$/, "");
const HOST = new URL(SITE).host;

// The key file lives in public/ and is named after the key itself.
const publicDir = join(dirname(fileURLToPath(import.meta.url)), "..", "public");
const keyFile = readdirSync(publicDir).find((f) => /indexnow.*\.txt$/.test(f));
if (!keyFile) throw new Error("No IndexNow key file found in public/");
const key = readFileSync(join(publicDir, keyFile), "utf8").trim();
const keyLocation = `${SITE}/${keyFile}`;

const sitemapRes = await fetch(`${SITE}/sitemap.xml`);
if (!sitemapRes.ok) throw new Error(`Sitemap fetch failed: ${sitemapRes.status}`);
const xml = await sitemapRes.text();
const urlList = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
if (urlList.length === 0) throw new Error("Sitemap had no <loc> entries");

console.log(`Submitting ${urlList.length} URLs for ${HOST} (key file ${keyFile})`);

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key, keyLocation, urlList }),
});

// 200 = accepted, 202 = accepted and the key is still being checked.
console.log(`IndexNow responded ${res.status} ${res.statusText}`);
const body = await res.text();
if (body) console.log(body);
if (!res.ok) process.exit(1);
