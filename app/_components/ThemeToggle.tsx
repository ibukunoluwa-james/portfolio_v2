"use client";

import { useState, useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => mo.disconnect();
}
const isDark = () => document.documentElement.classList.contains("dark");

export default function ThemeToggle({ className }: { className: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => false);
  const [spin, setSpin] = useState(0);

  const toggle = () => {
    const next = dark ? "light" : "dark";
    const root = document.documentElement;
    const apply = () => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
    };
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setSpin((n) => n + 1);

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof document.startViewTransition !== "function"
    ) {
      apply();
      return;
    }
    root.dataset.themeTransition = "";
    const t = document.startViewTransition(apply);
    t.finished.finally(() => {
      delete root.dataset.themeTransition;
    });
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      className={`relative grid place-items-center overflow-hidden ${className}`}
    >
      <span
        key={spin}
        className="grid place-items-center transition-transform duration-300"
        style={{ animation: spin ? "fade-up 0.3s ease-out both" : undefined }}
      >
        {dark ? (
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="currentColor" aria-hidden="true">
            <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" fill="currentColor" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </svg>
        )}
      </span>
    </button>
  );
}
