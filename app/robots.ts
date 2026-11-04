import { MetadataRoute } from "next";

// A crawler obeys only its most specific group, so every named bot carries the
// same disallows as "*". Private paths: feedback responses, the API, admin tools.
const DISALLOW = ["/feedback", "/api/", "/admin"];

const BOTS = [
  // Traditional search engines
  "Googlebot",
  "Bingbot",
  // OpenAI
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  // Anthropic (Claude)
  "anthropic-ai",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  // Google AI (Gemini / AI Overviews)
  "Google-Extended",
  // Perplexity
  "PerplexityBot",
  // Apple
  "Applebot",
  "Applebot-Extended",
  // Others
  "YouBot",
  "DuckAssistBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      ...BOTS.map((userAgent) => ({ userAgent, allow: "/", disallow: DISALLOW })),
      { userAgent: "*", allow: "/", disallow: DISALLOW },
    ],
    sitemap: "https://koreansnextdoor.com/sitemap.xml",
  };
}
