"use client";

import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content.tr";
import { useChoice, type Category } from "@/lib/consent";

const TAG = '<script src="https://fe.v2.ucookie.com.tr/ucookie.js" defer></script>';
const SIGNALS: [string, Category | null][] = [
  ["ad_storage", "ads"],
  ["ad_user_data", "ads"],
  ["ad_personalization", "ads"],
  ["analytics_storage", "analytics"],
  ["functionality_storage", "functional"],
  ["personalization_storage", "functional"],
  ["security_storage", null],
];

export const Connect = ({ text }: { text: Content["connect"] }) => {
  const [open, setOpen] = useState(0);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const choice = useChoice();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(TAG);
    } catch {
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };

  const panels = [
    <div className="code" key="code">
      <pre tabIndex={0}><code>{"<head>\n  "}<mark>{'<script\n    src="https://fe.v2.ucookie.com.tr/ucookie.js"\n    defer></script>'}</mark>{"\n</head>"}</code></pre>
      <button className="button button-light" type="button" onClick={copy}><span aria-live="polite">{copied ? text.copied : text.copy}</span></button>
    </div>,
    <table className="signals" key="signals">
      <caption>{text.signals}</caption>
      <tbody>
        {SIGNALS.map(([name, category]) => {
          const granted = category === null || choice[category];
          return (
            <tr key={name} data-granted={granted}>
              <th scope="row">{name}</th>
              <td>{granted ? text.granted : text.denied}</td>
            </tr>
          );
        })}
      </tbody>
    </table>,
    <div className="code" key="block">
      <pre tabIndex={0}><code>{"<script\n  "}<mark>{'type="text/plain"\n  data-category="targeting"'}</mark>{'\n  src="https://ornek.com/reklam.js">\n</script>'}</code></pre>
    </div>,
  ];

  return (
    <div className="connect">
      <div className="connect-list">
        {text.items.map((item, index) => (
          <div className="connect-item" key={item.title} data-open={index === open}>
            <h3>
              <button type="button" aria-expanded={index === open} aria-controls={`baglanti-${index}`} onClick={() => setOpen(index)}>{item.title}</button>
            </h3>
            <div className="connect-body" id={`baglanti-${index}`} inert={index !== open}>
              <div>
                <p>{item.text}</p>
                <div className="connect-inline">{index === open && panels[index]}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="connect-panel">{panels[open]}</div>
    </div>
  );
};
