"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

export const Rail = ({ label, children }: { label: string; children: ReactNode }) => {
  const grab = useRef<{ x: number; left: number } | null>(null);

  const down = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    grab.current = { x: event.clientX, left: event.currentTarget.scrollLeft };
  };
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!grab.current) return;
    const node = event.currentTarget;
    const distance = event.clientX - grab.current.x;
    if (!node.dataset.drag && Math.abs(distance) < 4) return;
    if (!node.dataset.drag) {
      node.dataset.drag = "true";
      node.setPointerCapture(event.pointerId);
    }
    node.scrollLeft = grab.current.left - distance;
  };
  const up = (event: PointerEvent<HTMLDivElement>) => {
    grab.current = null;
    delete event.currentTarget.dataset.drag;
  };

  return (
    <div className="rail-view">
      <div className="rail" role="region" aria-label={label} tabIndex={0} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onPointerLeave={up}>{children}</div>
    </div>
  );
};
