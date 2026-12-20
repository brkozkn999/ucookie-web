import { route, type ArticleKey, type Lang } from "./site";
import { guideEn } from "./guide.en";
import { guideTr, type Section } from "./guide.tr";
import { dataEn, setupEn, shopEn, switchEn } from "./pages.en";
import { dataTr, setupTr, shopTr, switchTr } from "./pages.tr";
import { en } from "./content.en";
import { tr, type Content } from "./content.tr";

export type { Content };
export const content: Record<Lang, Content> = { tr, en };
export const articles: Record<ArticleKey, Record<Lang, Section[]>> = {
  guide: { tr: guideTr, en: guideEn },
  setup: { tr: setupTr, en: setupEn },
  switching: { tr: switchTr, en: switchEn },
  shop: { tr: shopTr, en: shopEn },
  data: { tr: dataTr, en: dataEn },
};
export const ARTICLE_KEYS = Object.keys(articles) as ArticleKey[];
export const feature = (lang: Lang, group: number, item?: number) =>
  `${route("features", lang)}#${content[lang].features.groups[group].id}${item === undefined ? "" : `-${item + 1}`}`;
export const homeQuestions = (lang: Lang) => {
  const [, law, product] = content[lang].faq.groups;
  return [...law.items.slice(0, 3), ...law.items.slice(4), ...product.items.slice(0, 4)];
};
