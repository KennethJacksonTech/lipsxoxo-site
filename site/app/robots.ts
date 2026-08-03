import type { MetadataRoute } from "next";
import { SITE_URL } from "./sitemap";

// Static export: metadata routes must be forced static so Next can emit them at build time.
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    // Absolute — a relative Sitemap: directive is ignored by crawlers.
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
