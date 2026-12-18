import type { CSSProperties } from "react";

export const Words = ({ text }: { text: string }) =>
  text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="word">
        <span style={{ "--i": index } as CSSProperties}>{word}</span>
      </span>
    </span>
  ));
