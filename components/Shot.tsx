import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/site";
import { Arrow } from "./Icons";
import { Words } from "./Words";

export const Title = ({ text, href }: { text: string; href: string }) => (
  <h2 className="title-link"><Link href={href}><Words text={text} /></Link></h2>
);

export const Go = ({ text, href }: { text: string; href: string }) => (
  <Link className="text-link go" href={href}>{text}<Arrow /></Link>
);

export const Shot = ({ name, lang, title, text, alt, go, href }: { name: string; lang: Lang; title: string; text: string; alt: string; go: string; href: string }) => (
  <div className="show">
    <Link className="shot" href={href} tabIndex={-1} aria-label={go}>
      <Image src={`/ekran/${lang}/${name}.webp`} alt={alt} width={3090} height={2190} sizes="(max-width: 64em) 92vw, 42rem" quality={82} />
      <span className="shot-mark" aria-hidden="true"><Arrow /></span>
    </Link>
    <div className="show-text">
      <Title text={title} href={href} />
      <p>{text}</p>
      <Link className="button" href={href}>{go}<Arrow /></Link>
    </div>
  </div>
);
