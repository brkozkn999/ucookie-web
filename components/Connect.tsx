"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { Content } from "@/lib/content.tr";
import { useChoice, type Category } from "@/lib/consent";
import { Copy } from "./Icons";

type State = "idle" | "copied" | "manual";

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
  const [state, setState] = useState<State>("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const choice = useChoice();

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (event: MouseEvent<HTMLButtonElement>) => {
    const code = event.currentTarget.closest(".code")?.querySelector("mark");
    let next: State = "copied";
    try {
      await navigator.clipboard.writeText(TAG);
    } catch {
      if (code) getSelection()?.selectAllChildren(code);
      next = "manual";
    }
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), next === "copied" ? 3200 : 6000);
  };

  const panels = [
    <div className="code" data-state={state} key="code">
      <pre tabIndex={0}><code>{"<head>\n  "}<mark>{'<script\n    src="https://fe.v2.ucookie.com.tr/ucookie.js"\n    defer></script>'}</mark>{"\n</head>"}</code></pre>
      <div className="copy">
        <button className="button button-light copy-button" type="button" onClick={copy}>
          <Copy />
          <span className="copy-label">
            <span aria-hidden={state === "copied"}>{text.copy}</span>
            <span aria-hidden={state !== "copied"}>{text.copied}</span>
          </span>
        </button>
        <p className="copy-note" role="status">{state === "copied" ? text.paste : state === "manual" ? text.manual : ""}</p>
      </div>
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
