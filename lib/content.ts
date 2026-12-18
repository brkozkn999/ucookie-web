import type { Lang } from "./site";
import { en } from "./content.en";
import { tr, type Content } from "./content.tr";

export type { Content };
export const content: Record<Lang, Content> = { tr, en };
