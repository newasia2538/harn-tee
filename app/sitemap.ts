import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/harn-tee/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: siteUrl }];
}
