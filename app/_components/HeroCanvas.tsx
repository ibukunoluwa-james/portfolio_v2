"use client";

import { useEffect, useRef } from "react";

const cssVar = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

function rgb(hex: string) {
  const h = hex.replace("#", "");
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).join(" ");
}

/** A dot grid that ripples on its own and bulges toward the pointer. */
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const target = { x: -9999, y: -9999, active: false };
    const cur = { x: -9999, y: -9999, strength: 0 };
    let colors = { dot: "", accent: "" };

    const readColors = () => {
      colors = { dot: rgb(cssVar("--muted")), accent: rgb(cssVar("--accent")) };
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms: number) => {
      ctx.clearRect(0, 0, w, h);
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;
      cur.strength += ((target.active ? 1 : 0) - cur.strength) * 0.08;
      const t = ms / 1000;
      for (let y = 13; y < h; y += 26) {
        for (let x = 13; x < w; x += 26) {
          const wave = reduced ? 0.5 : (Math.sin(0.006 * x + 0.004 * y - 0.6 * t) + 1) / 2;
          const dx = x - cur.x;
          const dy = y - cur.y;
          const dist = Math.hypot(dx, dy);
          const near = Math.max(0, 1 - dist / 190) * cur.strength;
          const e = near * near;
          const push = dist > 0 ? (7 * e) / dist : 0;
          ctx.beginPath();
          ctx.arc(x + dx * push, y + dy * push, 0.9 + 1.7 * e + 0.35 * wave, 0, Math.PI * 2);
          ctx.fillStyle =
            e > 0.02
              ? `rgb(${colors.accent} / ${0.25 + 0.75 * e})`
              : `rgb(${colors.dot} / ${0.14 + 0.16 * wave})`;
          ctx.fill();
        }
      }
    };
    const loop = (ms: number) => {
      draw(ms);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (reduced) draw(0);
      else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      target.x = e.clientX - r.left;
      target.y = e.clientY - r.top;
      target.active = target.y >= 0 && target.y <= r.height;
      if (cur.x < -1000) {
        cur.x = target.x;
        cur.y = target.y;
      }
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      start();
    });
    const mo = new MutationObserver(() => {
      readColors();
      if (reduced) draw(0);
    });
    const ro = new ResizeObserver(() => {
      resize();
      if (reduced) draw(0);
    });

    readColors();
    resize();
    start();
    io.observe(canvas);
    ro.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", start);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full [mask-image:radial-gradient(ellipse_80%_70%_at_60%_40%,#000_30%,transparent_85%)]"
    />
  );
}
