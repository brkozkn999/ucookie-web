export type Lang = "tr" | "en";
export type PageKey = "home" | "features" | "faq" | "customers" | "about" | "contact";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ucookie.com.tr").replace(/\/$/, "");

export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { tr: "/", en: "/en" },
  features: { tr: "/ozellikler", en: "/en/features" },
  faq: { tr: "/merak-edilenler", en: "/en/faq" },
  customers: { tr: "/referanslar", en: "/en/customers" },
  about: { tr: "/hakkimizda", en: "/en/about" },
  contact: { tr: "/iletisim", en: "/en/contact" },
};

export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];
export const route = (page: PageKey, lang: Lang) => ROUTES[page][lang];
export const absolute = (path: string) => SITE_URL + (path === "/" ? "" : path);

export const COMPANY = {
  name: "Uzman CRM",
  url: "https://uzmancrm.com",
  email: "info@uzmancrm.com",
  phone: "+90 216 642 53 88",
  support: "+90 544 411 26 39",
  street: "İnkılap Mah. Küçüksu Cad. No: 64A, Antasya Residence",
  district: "Ümraniye",
  city: "İstanbul",
  founded: "2011",
};

export const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
