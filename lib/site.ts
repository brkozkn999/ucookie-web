export type Lang = "tr" | "en";
export type PageKey = "home" | "features" | "faq" | "customers" | "about" | "contact" | "cookies";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ucookie.com.tr").replace(/\/$/, "");

export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { tr: "/", en: "/en" },
  features: { tr: "/ozellikler", en: "/en/features" },
  faq: { tr: "/merak-edilenler", en: "/en/faq" },
  customers: { tr: "/referanslar", en: "/en/customers" },
  about: { tr: "/hakkimizda", en: "/en/about" },
  contact: { tr: "/iletisim", en: "/en/contact" },
  cookies: { tr: "/cerez-politikasi", en: "/en/cookie-policy" },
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
  whatsapp: "905454112632",
  street: "İnkılap Mah. Küçüksu Cad. No: 64A, Antasya Residence",
  district: "Ümraniye",
  city: "İstanbul",
  founded: "2011",
};

export const PRIVACY: Record<Lang, string> = {
  tr: "https://uzmancrm.com/gizlilik-politikasi/",
  en: "https://uzmancrm.com/en/privacy-policy/",
};

export const UPDATED = "2026-12-19";
export const updatedText = (lang: Lang) => new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }).format(new Date(UPDATED));
export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${COMPANY.name}, ${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city}`)}`;
export const whatsapp = (message: string) => `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
export const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
