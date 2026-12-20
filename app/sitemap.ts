import type { MetadataRoute } from "next";
import { languages } from "@/lib/seo";
import { PAGE_KEYS, ROUTES, UPDATED, absolute, type Lang } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_KEYS.flatMap((page) =>
    (["tr", "en"] as Lang[]).map((lang) => ({ url: absolute(ROUTES[page][lang]), lastModified: UPDATED[page], alternates: { languages: languages(page) } })),
  );
}
