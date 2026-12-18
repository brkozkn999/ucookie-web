import { Records } from "@/components/Records";
import { Scanner } from "@/components/Scanner";
import { Studio } from "@/components/Studio";
import { content } from "@/lib/content";
import type { Lang } from "@/lib/site";
import { Inner } from "./Inner";

export const Features = ({ lang }: { lang: Lang }) => {
  const { features, scan, studio, records } = content[lang];
  const demos = [
    <Scanner key="scan" text={scan.demo} kinds={records.kinds} />,
    <Studio key="studio" text={studio.demo} colors={studio.colors} />,
    null,
    <Records key="records" text={records.demo} kinds={records.kinds} />,
  ];
  return (
    <Inner page="features" lang={lang} title={features.title} text={features.text}>
      {features.groups.map((group, index) => (
        <section className="feature" id={group.id} key={group.id}>
          <div className="feature-title">
            <h2>{group.title}</h2>
            <p>{group.text}</p>
          </div>
          {demos[index] && <div className="feature-demo">{demos[index]}</div>}
          <dl>
            {group.items.map(([name, about], item) => (
              <div id={`${group.id}-${item + 1}`} key={name}><dt>{name}</dt><dd>{about}</dd></div>
            ))}
          </dl>
        </section>
      ))}
      <section className="section specs">
        <h2>{features.specs.title}</h2>
        <dl>
          {features.specs.items.map(([name, about]) => (
            <div key={name}><dt>{name}</dt><dd>{about}</dd></div>
          ))}
        </dl>
      </section>
    </Inner>
  );
};
