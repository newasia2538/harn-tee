import type { MetadataRoute } from "next";
import { siteUrl, splitMealGuidePath } from "@/lib/harn-tee/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }, { url: new URL(splitMealGuidePath, siteUrl).href }];
}
