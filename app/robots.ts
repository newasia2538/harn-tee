import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/harn-tee/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("sitemap.xml", siteUrl).href,
  };
}
