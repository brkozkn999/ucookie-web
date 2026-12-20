import type { MetadataRoute } from "next";
import { PAGE_KEYS, ROUTES, UPDATED, absolute, type Lang } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGE_KEYS.flatMap((page) => {
    const languages = { tr: absolute(ROUTES[page].tr), en: absolute(ROUTES[page].en), "x-default": absolute(ROUTES[page].tr) };
    return (["tr", "en"] as Lang[]).map((lang) => ({ url: absolute(ROUTES[page][lang]), lastModified: UPDATED[page], alternates: { languages } }));
  });
}
