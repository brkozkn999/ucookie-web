"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Content } from "@/lib/content.tr";

const ScanScene = dynamic(() => import("./stage/ScanScene").then((module) => module.ScanScene), { ssr: false });

type Props = { text: Content["scanner"]["full"]["scene"]; demo: Content["scan"]["demo"]; kinds: string[] };

export const ScanDemo = ({ text, demo, kinds }: Props) => {
  const frame = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        setNear(true);
      },
      { rootMargin: "400px" },
    );
    watcher.observe(node);
    return () => watcher.disconnect();
  }, []);

  return (
    <div className="scan-demo">
      <div className="scan-scene" ref={frame} role="img" aria-label={text.label}>
        {near && <ScanScene text={text} demo={demo} kinds={kinds} />}
      </div>
    </div>
  );
};
