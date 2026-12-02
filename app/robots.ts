import type { MetadataRoute } from "next";
import { primarySiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${primarySiteUrl}/sitemap.xml`,
  };
}
