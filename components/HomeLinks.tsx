import { languages } from "@/lib/seo";
import { absolute, route, type Lang } from "@/lib/site";

export const HomeLinks = ({ lang }: { lang: Lang }) => {
  const url = absolute(route("home", lang));
  return (
    <>
      <link rel="canonical" href={url} />
      {Object.entries(languages("home")).map(([code, href]) => <link key={code} rel="alternate" hrefLang={code} href={href} />)}
      <meta property="og:url" content={url} />
    </>
  );
};
