type Item = { q: string; a: string[]; quote?: { text: string; by: string; url: string } };

export const Faq = ({ items, name }: { items: Item[]; name: string }) => (
  <div className="faq">
    {items.map((item) => (
      <details key={item.q} name={name}>
        <summary><h3>{item.q}</h3></summary>
        <div className="faq-answer">
          {item.a.map((part) => <p key={part.slice(0, 24)}>{part}</p>)}
          {item.quote && (
            <figure>
              <blockquote cite={item.quote.url}><p>“{item.quote.text}”</p></blockquote>
              <figcaption><a className="text-link" href={item.quote.url}>{item.quote.by}</a></figcaption>
            </figure>
          )}
        </div>
      </details>
    ))}
  </div>
);
