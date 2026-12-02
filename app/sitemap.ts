import type { MetadataRoute } from "next";
import { primarySiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/itobori-women-irons", "/site-guide", "/privacy"].map((path) => ({
    url: `${primarySiteUrl}${path}`,
  }));
}
