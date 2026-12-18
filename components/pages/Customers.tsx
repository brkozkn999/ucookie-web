import { LogoWall } from "@/components/Logos";
import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Customers = ({ lang }: { lang: Lang }) => {
  const { customers } = content[lang];
  return (
    <Inner page="customers" lang={lang} title={customers.pageTitle} text={customers.pageText}>
      <div className="section"><LogoWall /></div>
    </Inner>
  );
};
