"use client";

import { useRef, type ReactNode } from "react";
import { Arrow } from "./Icons";

export const Rail = ({ label, back, next, children }: { label: string; back: string; next: string; children: ReactNode }) => {
  const rail = useRef<HTMLDivElement>(null);
  const move = (way: number) => {
    const node = rail.current;
    const card = node?.querySelector("li");
    if (!node || !card) return;
    node.scrollBy({ left: way * card.offsetWidth * 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="rail-view">
        <div className="rail" ref={rail} role="region" aria-label={label} tabIndex={0}>{children}</div>
      </div>
      <div className="rail-moves">
        <button type="button" aria-label={back} onClick={() => move(-1)}><Arrow back /></button>
        <button type="button" aria-label={next} onClick={() => move(1)}><Arrow /></button>
      </div>
    </div>
  );
};
