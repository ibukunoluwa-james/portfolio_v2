"use client";

import { useEffect, useRef } from "react";

/** Draws an accent line down the timeline as the section scrolls past. */
export default function TimelineLine({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const bar = fill.current;
    if (!el || !bar) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.6 - r.top) / r.height;
      bar.style.transform = `scaleY(${Math.min(1, Math.max(0, p))})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={wrap} className="relative lg:col-span-8">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-[7px] w-px bg-line">
        <span
          ref={fill}
          className="absolute inset-0 origin-top bg-accent"
          style={{ transform: "scaleY(0)" }}
        />
      </span>
      {children}
    </div>
  );
}
