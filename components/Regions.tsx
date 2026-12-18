import type { Content } from "@/lib/content.tr";
import { Rail } from "./Rail";
import { Go, Title } from "./Shot";

const SHAPES = ["tr", "eu", "uk", "br", "ca", "world"];

export const Regions = ({ text, go, href }: { text: Content["regions"]; go: string; href: string }) => (
  <section className="field regions">
    <div className="caption">
      <Title text={text.title} href={href} />
      <div>
        <p>{text.text}</p>
        <Go text={go} href={href} />
      </div>
    </div>
    <Rail label={text.hint}>
      <ul>
        {text.items.map((item, index) => (
          <li key={item.place}>
            <h3>{item.place}</h3>
            <p className="rail-law">{item.law}</p>
            <img className="rail-shape" src={`/bolge/${SHAPES[index]}.svg`} alt="" width={240} height={150} loading="lazy" decoding="async" />
            <p className="rail-mode">{item.mode}</p>
            <p>{item.text}</p>
          </li>
        ))}
      </ul>
    </Rail>
  </section>
);
