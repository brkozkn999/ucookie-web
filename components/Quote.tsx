export const Quote = ({ text, by, url }: { text: string; by: string; url: string }) => (
  <figure className="quote">
    <blockquote cite={url}><p>“{text}”</p></blockquote>
    <figcaption><a className="text-link" href={url}>{by}</a></figcaption>
  </figure>
);
