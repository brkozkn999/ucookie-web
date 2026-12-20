import type { Metadata } from "next";
import { ARTICLE_KEYS, articles, content, homeQuestions } from "./content";
import { COMPANY, PAGE_KEYS, ROUTES, SHARE_URL, SITE_URL, UPDATED, absolute, route, type ArticleKey, type Lang, type PageKey } from "./site";

const isArticle = (page: PageKey): page is ArticleKey => (ARTICLE_KEYS as PageKey[]).includes(page);

export const languages = (page: PageKey) => ({ tr: absolute(ROUTES[page].tr), en: absolute(ROUTES[page].en), "x-default": absolute(ROUTES[page].tr) });

export const pageMetadata = (page: PageKey, lang: Lang): Metadata => {
  const { title, description } = content[lang].meta[page];
  const url = absolute(route(page, lang));
  const { social } = content[lang];
  const home = page === "home";
  const image = `${SHARE_URL}/og-${lang}.jpg`;
  return {
    title,
    description,
    authors: [{ name: COMPANY.name, url: COMPANY.url }],
    publisher: COMPANY.name,
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    formatDetection: { telephone: false },
    ...(!home && { alternates: { canonical: url, languages: languages(page) } }),
    openGraph: {
      type: isArticle(page) ? "article" : "website",
      siteName: "UCookie",
      title: home ? social.title : title,
      description: home ? social.text : description,
      ...(!home && { url }),
      locale: lang === "tr" ? "tr_TR" : "en_US",
      alternateLocale: lang === "tr" ? "en_US" : "tr_TR",
      images: [{ url: image, type: "image/jpeg", width: 1200, height: 630, alt: content[lang].hero.title.join(" ") }],
    },
    twitter: { card: "summary_large_image", title: home ? social.longTitle : title, description: home ? social.longText : description, images: [image] },
  };
};

const ORG = `${SITE_URL}/#organization`;
const SITE = `${SITE_URL}/#website`;
const APP = `${SITE_URL}/#software`;

const organization = {
  "@type": "Organization",
  "@id": ORG,
  name: COMPANY.name,
  url: COMPANY.url,
  logo: { "@type": "ImageObject", url: COMPANY.logo, width: 192, height: 192 },
  foundingDate: COMPANY.founded,
  sameAs: [COMPANY.linkedin],
  knowsAbout: ["Cookie consent", "KVKK", "GDPR", "Google Consent Mode v2", "CRM"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", telephone: COMPANY.support.replace(/\s/g, ""), email: COMPANY.email },
  email: COMPANY.email,
  telephone: COMPANY.phone.replace(/\s/g, ""),
  address: {
    "@type": "PostalAddress",
    streetAddress: COMPANY.street,
    addressLocality: COMPANY.district,
    addressRegion: COMPANY.city,
    addressCountry: "TR",
  },
  brand: { "@type": "Brand", name: "UCookie", logo: `${SITE_URL}/icon-512.png`, url: SITE_URL },
};

const breadcrumb = (page: PageKey, lang: Lang) => {
  const names: Partial<Record<PageKey, string>> = content[lang].nav;
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "UCookie", item: absolute(route("home", lang)) },
      { "@type": "ListItem", position: 2, name: names[page], item: absolute(route(page, lang)) },
    ],
  };
};

const faq = (page: PageKey, lang: Lang) => ({
  "@type": "FAQPage",
  "@id": `${absolute(route(page, lang))}#faq`,
  inLanguage: lang,
  mainEntity: (page === "home" ? homeQuestions(lang) : page === "scan" ? content[lang].scanner.faq : content[lang].faq.groups.flatMap((group) => group.items)).map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a.join(" ") },
  })),
});

const software = (lang: Lang) => ({
  "@type": "SoftwareApplication",
  "@id": APP,
  name: "UCookie",
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "Consent management platform",
  operatingSystem: "Web",
  url: absolute(route("home", lang)),
  description: content[lang].what.text,
  inLanguage: ["tr", "en"],
  featureList: content[lang].features.groups.flatMap((group) => group.items.map(([name]) => name)),
  publisher: { "@id": ORG },
});

const film = (lang: Lang) => ({
  "@type": "VideoObject",
  "@id": `${SITE_URL}/#film`,
  name: content[lang].film.label,
  description: content[lang].what.text,
  thumbnailUrl: `${SITE_URL}/film/kapak.jpg`,
  contentUrl: `${SITE_URL}/film/ucookie-1080.mp4`,
  uploadDate: "2026-12-18T09:00:00+03:00",
  duration: "PT52S",
  inLanguage: "tr",
  publisher: { "@id": ORG },
});

const PAGE_TYPE: Record<PageKey, string> = {
  home: "WebPage",
  features: "WebPage",
  faq: "WebPage",
  customers: "CollectionPage",
  about: "AboutPage",
  contact: "ContactPage",
  cookies: "WebPage",
  guide: "WebPage",
  scan: "WebPage",
  setup: "WebPage",
  switching: "WebPage",
  shop: "WebPage",
  data: "WebPage",
};

const article = (page: ArticleKey, lang: Lang) => {
  const url = absolute(route(page, lang));
  const { title, description } = content[lang].meta[page];
  const sections = articles[page][lang];
  const citation = [...new Set(sections.flatMap((section) => section.sources.map(([, source]) => source)))];
  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline: content[lang][page].title,
    alternativeHeadline: title,
    description,
    inLanguage: lang,
    image: absolute(`/og-${lang}.jpg`),
    datePublished: "2026-12-20",
    dateModified: UPDATED[page],
    author: { "@id": ORG },
    publisher: { "@id": ORG },
    mainEntityOfPage: { "@id": `${url}#page` },
    articleSection: sections.map((section) => section.q),
    ...(citation.length > 0 && { citation }),
  };
};

export const pageSchema = (page: PageKey, lang: Lang) => {
  const url = absolute(route(page, lang));
  const { title, description } = content[lang].meta[page];
  const graph: object[] = [
    organization,
    { "@type": "WebSite", "@id": SITE, url: absolute("/"), name: "UCookie", inLanguage: ["tr", "en"], publisher: { "@id": ORG } },
    { "@type": PAGE_TYPE[page], "@id": `${url}#page`, url, name: title, description, inLanguage: lang, dateModified: UPDATED[page], isPartOf: { "@id": SITE }, about: { "@id": APP } },
    software(lang),
  ];
  graph.push(page === "home" ? film(lang) : breadcrumb(page, lang));
  if (page === "faq" || page === "home" || page === "scan") graph.push(faq(page, lang));
  if (isArticle(page)) graph.push(article(page, lang));
  return { "@context": "https://schema.org", "@graph": graph };
};

export const llmsText = () => {
  const list = (lang: Lang) =>
    PAGE_KEYS.map((page) => `- [${content[lang].meta[page].title}](${absolute(route(page, lang))}): ${content[lang].meta[page].description}`).join("\n");
  const answers = (lang: Lang) =>
    content[lang].faq.groups.flatMap((group) => group.items.map((item) => `### ${item.q}\n\n${item.a.join("\n\n")}`)).join("\n\n");
  return `# UCookie

> ${content.en.what.text}

UCookie is developed by ${COMPANY.name}, founded in ${COMPANY.founded} in ${COMPANY.city}, Türkiye. The default language of the site is Turkish; English pages live under /en.

## Pages in Turkish

${list("tr")}

## Pages in English

${list("en")}

## Features

${content.en.features.groups.map((group) => `- ${group.title}: ${group.items.map(([name, text]) => `${name} (${text})`).join(" ")}`).join("\n")}

## Questions and answers

${answers("en")}

## Sorular ve yanıtlar

${answers("tr")}

## Contact

- Email: ${COMPANY.email}
- Phone: ${COMPANY.phone}
- Address: ${COMPANY.street}, ${COMPANY.district}, ${COMPANY.city}, Türkiye
`;
};
