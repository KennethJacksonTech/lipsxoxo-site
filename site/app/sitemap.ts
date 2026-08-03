import type { MetadataRoute } from "next";

// Static export: metadata routes must be forced static so Next can emit them at build time.
export const dynamic = "force-static";

// Canonical production host. www is canonical here — the apex 307s to www.
// Trimmed + de-slashed so a trailing newline on a Vercel env var can't corrupt every <loc>.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.lipsxoxo.com"
).replace(/\/+$/, "");

// next.config.ts sets trailingSlash: true — every <loc> must carry the slash or it eats a 308.
const ROUTES = ["/", "/products/", "/collections/", "/science/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));
}
