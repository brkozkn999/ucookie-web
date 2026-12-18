"use client";

import { useRef, useState } from "react";
import type { Content } from "@/lib/content.tr";

export const Film = ({ text }: { text: Content["film"] }) => {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    void video.current?.play().catch(() => undefined);
    video.current?.focus();
  };

  return (
    <figure className="film">
      <div className="film-frame">
        <video ref={video} controls={started} preload="none" playsInline width={1920} height={1080} aria-label={text.label} tabIndex={started ? 0 : -1}>
          <source src="/film/ucookie-720.mp4" type="video/mp4" media="(max-width: 48em)" />
          <source src="/film/ucookie-1080.mp4" type="video/mp4" />
        </video>
        {!started && (
          <button className="film-play" type="button" onClick={play}>
            <img src="/film/kapak-960.avif" srcSet="/film/kapak-960.avif 960w, /film/kapak-1920.avif 1920w" sizes="(max-width: 64em) 92vw, 76vw" width={1920} height={1080} alt="" loading="lazy" decoding="async" />
            <span className="film-tag">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" /></svg>
              {text.play}
              <span className="film-time">{text.time}</span>
            </span>
          </button>
        )}
      </div>
      {text.note && <figcaption>{text.note}</figcaption>}
    </figure>
  );
};
