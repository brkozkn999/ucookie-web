import { pageSchema } from "@/lib/seo";
import type { Lang, PageKey } from "@/lib/site";

export const Schema = ({ page, lang }: { page: PageKey; lang: Lang }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchema(page, lang)).replace(/</g, "\\u003c") }}
  />
);
