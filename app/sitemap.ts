import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { slugOf, videos } from "@/lib/videos";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/services", "/about", "/contact"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
    ...videos.map((v) => ({ url: `${site.url}/work/${slugOf(v)}`, lastModified: new Date() })),
  ];
}
