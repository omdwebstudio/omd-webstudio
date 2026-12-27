import type { MetadataRoute } from "next";
import { getBaseUrl, isIndexingAllowed } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl();
  const allowed = isIndexingAllowed();

  if (!allowed) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
