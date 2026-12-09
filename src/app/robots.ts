import type { MetadataRoute } from "next";
import { isPreviewDeploy, siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  if (isPreviewDeploy) {
    return {
      rules: { userAgent: "*", disallow: "/" },
      host: siteUrl,
    };
  }
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "Applebot", allow: "/" },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
