"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ phrases }: { phrases: string[] }) {
  const [text, setText] = useState(phrases[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let idx = 0;
    let len = phrases[0].length;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const full = phrases[idx];
      if (!deleting && len === full.length) {
        deleting = true;
        timer = setTimeout(tick, 1600);
        return;
      }
      if (deleting && len === 0) {
        deleting = false;
        idx = (idx + 1) % phrases.length;
        timer = setTimeout(tick, 250);
        return;
      }
      len += deleting ? -1 : 1;
      setText(phrases[idx].slice(0, len));
      timer = setTimeout(tick, deleting ? 35 : 75);
    };

    timer = setTimeout(tick, 1600);
    return () => clearTimeout(timer);
  }, [phrases]);

  return (
    <>
      <span aria-hidden="true">{text}</span>
      <span aria-hidden="true" className="animate-pulse">
        |
      </span>
      <span className="sr-only">{phrases.join(", ")}</span>
    </>
  );
}
