import { route, type Lang } from "./site";
import { en } from "./content.en";
import { tr, type Content } from "./content.tr";

export type { Content };
export const content: Record<Lang, Content> = { tr, en };
export const feature = (lang: Lang, group: number, item?: number) =>
  `${route("features", lang)}#${content[lang].features.groups[group].id}${item === undefined ? "" : `-${item + 1}`}`;
export const homeQuestions = (lang: Lang) => {
  const [, law, product] = content[lang].faq.groups;
  return [...law.items.slice(0, 3), ...law.items.slice(4), ...product.items.slice(0, 4)];
};
