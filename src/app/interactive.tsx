"use client";

import { useEffect, useRef } from "react";

/** Letters widen and thicken as the pointer passes, using the font's width axis. */
export function KineticName({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const letters = [...ref.current!.querySelectorAll<HTMLElement>("[data-letter]")];
    const level = letters.map(() => 0);
    let px = -9999, py = -9999, frame = 0;
    const start = performance.now();
    const move = (e: PointerEvent) => { px = e.clientX; py = e.clientY; };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (scrollY > innerHeight) return;
      const t = (now - start) / 1000;
      const boxes = letters.map((l) => l.getBoundingClientRect());
      letters.forEach((l, i) => {
        const b = boxes[i];
        const d = Math.hypot(px - (b.left + b.width / 2), (py - (b.top + b.height / 2)) * 0.8);
        const hover = Math.exp(-((d / (b.height * 1.1)) ** 2));
        const intro = Math.exp(-((t * 9 - 3 - i) ** 2) / 5);
        level[i] += (Math.max(hover, intro) - level[i]) * 0.14;
        l.style.fontVariationSettings = `"wdth" ${(75 + level[i] * 37).toFixed(1)}, "wght" ${(500 + level[i] * 300).toFixed(0)}`;
      });
    };
    addEventListener("pointermove", move);
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); removeEventListener("pointermove", move); };
  }, []);

  return (
    <h1 ref={ref} className="name">
      <span className="sr-only">{lines.join(" ")}</span>
      {lines.map((line) => (
        <span key={line} className="block whitespace-nowrap" aria-hidden="true">
          {[...line].map((ch, i) => <span key={i} data-letter="">{ch}</span>)}
        </span>
      ))}
    </h1>
  );
}

export function WordInput() {
  return (
    <label className="block w-full max-w-sm">
      <span className="block text-base">Type your name</span>
      <input
        type="text"
        maxLength={14}
        autoComplete="off"
        spellCheck={false}
        placeholder="HOLA"
        className="word-input"
        onChange={(e) => dispatchEvent(new CustomEvent("stage:word", { detail: e.target.value }))}
      />
    </label>
  );
}
