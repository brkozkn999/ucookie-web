export type Lang = "tr" | "en";
export type PageKey = "home" | "features" | "faq" | "customers" | "about" | "contact" | "cookies" | "guide" | "scan" | "setup" | "switching" | "shop" | "data";
export type ArticleKey = "guide" | "setup" | "switching" | "shop" | "data";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://ucookie.com.tr").replace(/\/$/, "");

export const SHARE_URL = (process.env.NEXT_PUBLIC_SHARE_URL || "https://ucookie-web.ibrahimberkozkan34.workers.dev").replace(/\/$/, "");

export const ROUTES: Record<PageKey, Record<Lang, string>> = {
  home: { tr: "/", en: "/en" },
  features: { tr: "/ozellikler", en: "/en/features" },
  faq: { tr: "/merak-edilenler", en: "/en/faq" },
  customers: { tr: "/referanslar", en: "/en/customers" },
  about: { tr: "/hakkimizda", en: "/en/about" },
  contact: { tr: "/iletisim", en: "/en/contact" },
  cookies: { tr: "/cerez-politikasi", en: "/en/cookie-policy" },
  guide: { tr: "/cerez-izni-rehberi", en: "/en/cookie-consent-guide" },
  scan: { tr: "/ucretsiz-cerez-tarama", en: "/en/free-cookie-scan" },
  setup: { tr: "/kurulum", en: "/en/setup" },
  switching: { tr: "/cerez-araci-degistirme", en: "/en/switch-cookie-consent-tool" },
  shop: { tr: "/e-ticaret-cerez-izni", en: "/en/online-store-cookie-consent" },
  data: { tr: "/veri-ve-guvenlik", en: "/en/data-and-security" },
};

export const PAGE_KEYS = Object.keys(ROUTES) as PageKey[];
export const route = (page: PageKey, lang: Lang) => ROUTES[page][lang];
export const absolute = (path: string) => SITE_URL + path;

export const COMPANY = {
  name: "Uzman CRM",
  url: "https://uzmancrm.com",
  logo: "https://uzmancrm.com/favicon.png",
  email: "info@uzmancrm.com",
  phone: "+90 216 642 53 88",
  support: "+90 544 411 26 39",
  whatsapp: "905454112632",
  street: "İnkılap Mah. Küçüksu Cad. No: 64A, Antasya Residence",
  district: "Ümraniye",
  city: "İstanbul",
  founded: "2011",
  linkedin: "https://www.linkedin.com/company/uzman-crm/",
};

export const PRIVACY: Record<Lang, string> = {
  tr: "https://uzmancrm.com/gizlilik-politikasi/",
  en: "https://uzmancrm.com/en/privacy-policy/",
};

export const UPDATED: Record<PageKey, string> = {
  home: "2026-12-20",
  features: "2026-12-20",
  faq: "2026-12-19",
  customers: "2026-12-19",
  about: "2026-12-19",
  contact: "2026-12-19",
  cookies: "2026-12-20",
  guide: "2026-12-20",
  scan: "2026-12-20",
  setup: "2026-12-20",
  switching: "2026-12-20",
  shop: "2026-12-20",
  data: "2026-12-20",
};
export const directions = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${COMPANY.name}, ${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city}`)}`;
export const whatsapp = (message: string) => `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(message)}`;
export const tel = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;
