import type { MetadataRoute } from "next";
import { privateRoutes } from "@/lib/seo";
import { siteUrl } from "@/lib/site-config";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: [...privateRoutes] }],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
