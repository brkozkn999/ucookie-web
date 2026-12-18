import type { Content } from "@/lib/content.tr";
import { Rail } from "./Rail";
import { Words } from "./Words";

const SHAPES = ["tr", "eu", "uk", "br", "ca", "world"];

export const Regions = ({ text }: { text: Content["regions"] }) => (
  <section className="field regions">
    <div className="caption">
      <h2><Words text={text.title} /></h2>
      <p>{text.text}</p>
    </div>
    <Rail label={text.hint} back={text.back} next={text.next}>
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
