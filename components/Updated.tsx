import { content } from "@/lib/content";
import { UPDATED, type Lang, type PageKey } from "@/lib/site";

export const Updated = ({ page, lang }: { page: PageKey; lang: Lang }) => (
  <p className="updated">
    {content[lang].updated} <time dateTime={UPDATED[page]}>{UPDATED[page]}</time>
  </p>
);
