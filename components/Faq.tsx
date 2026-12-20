import { Quote } from "./Quote";

type Item = { q: string; a: string[]; quote?: { text: string; by: string; url: string } };

export const Faq = ({ items, name }: { items: Item[]; name: string }) => (
  <div className="faq">
    {items.map((item) => (
      <details key={item.q} name={name}>
        <summary><h3>{item.q}</h3></summary>
        <div className="faq-answer">
          {item.a.map((part) => <p key={part.slice(0, 24)}>{part}</p>)}
          {item.quote && <Quote {...item.quote} />}
        </div>
      </details>
    ))}
  </div>
);
