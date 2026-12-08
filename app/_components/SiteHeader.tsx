"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import { navItems, profile, socialLinks } from "./data";

const roundBtn =
  "size-9 rounded-full border border-line bg-surface text-fg shadow-[0_6px_20px_-8px_rgb(0_0_0/0.3)] transition-[transform,background-color] duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-px hover:bg-surface-2 active:scale-95 sm:size-11";

function Monogram() {
  return (
    <span
      aria-hidden="true"
      className="relative grid size-10 place-items-center overflow-hidden rounded-[10px] bg-bg font-display text-[16px] leading-none font-bold tracking-[-0.06em] sm:size-12 sm:rounded-xl sm:text-[19px]"
    >
      <span className="absolute inset-0 bg-fg" />
      <span className="logo-type relative text-[color:var(--logo-ink,var(--bg))]">
        <span>{profile.initials}</span>
      </span>
    </span>
  );
}

function RollLabel({ label }: { label: string }) {
  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="flex">
        {[...label].map((ch, i) => (
          <span key={i} className="menu-roll-char">
            <span
              className="menu-roll-track"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span>{ch}</span>
              <span>{ch}</span>
            </span>
          </span>
        ))}
      </span>
    </>
  );
}

function useLagosTime() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-NG", {
      timeZone: profile.timeZone,
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const time = useLagosTime();

  const close = () => {
    setOpen(false);
    menuBtn.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtn.current?.focus({ preventScroll: true });
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const f = [
        ...panel.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])'
        ),
      ];
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setOpen(false);
    // Let the page unlock scrolling before jumping.
    requestAnimationFrame(() =>
      document.getElementById(id)?.scrollIntoView({ behavior: "auto" })
    );
  };

  return (
    <>
      <div
        ref={panel}
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        data-open={open}
        className="menu-curtain page-curtain fixed inset-0 z-80 overflow-y-auto"
        style={{ "--logo-ink": "var(--fg)" } as React.CSSProperties}
      >
        <div className="on-curtain mx-auto flex min-h-dvh w-full max-w-[88rem] flex-col px-5 text-fg sm:px-8 lg:px-12">
          <div aria-hidden="true" className="h-[3.5rem] shrink-0 sm:h-[4.25rem]" />
          <div className="menu-fade absolute top-4 left-4 flex items-center gap-2.5 sm:top-5 sm:left-6 sm:gap-3">
            <Monogram />
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close menu"
              tabIndex={open ? 0 : -1}
              className="group/close grid size-9 place-items-center rounded-full border border-line text-fg transition-colors duration-200 hover:border-fg sm:size-11"
            >
              <span
                aria-hidden="true"
                className="relative block size-4 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/close:rotate-90"
              >
                <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-[1.5px] w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Primary" className="flex-1 pt-[clamp(2rem,9vh,6rem)] pb-12">
            <ol className="menu-list flex flex-col">
              {navItems.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <div
                    className="menu-item"
                    style={{ "--n": i } as React.CSSProperties}
                  >
                    <a
                      href={`#${item.id}`}
                      tabIndex={open ? 0 : -1}
                      onClick={(e) => go(e, item.id)}
                      className="menu-link flex items-start gap-3 py-1 font-display text-[clamp(3rem,11.5vw,8.75rem)] leading-[0.92] font-bold tracking-[-0.045em] uppercase outline-offset-4 sm:gap-5"
                    >
                      <RollLabel label={item.label} />
                      <span
                        aria-hidden="true"
                        className="mt-[0.35em] font-mono text-[11px] leading-none font-normal tracking-normal text-muted sm:text-xs"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </div>
                </li>
              ))}
            </ol>
          </nav>

          <div className="menu-fade grid shrink-0 gap-8 pb-8 font-mono text-xs leading-none tracking-[0.08em] uppercase sm:grid-cols-3 sm:pb-12">
            <ul className="flex flex-col gap-3.5">
              {socialLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={open ? 0 : -1}
                    className="group/meta inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-fg"
                  >
                    {l.label}
                    <span aria-hidden="true" className="transition-transform duration-300 group-hover/meta:translate-x-0.5 group-hover/meta:-translate-y-0.5">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-3.5 sm:self-end">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  tabIndex={open ? 0 : -1}
                  className="text-muted transition-colors duration-200 hover:text-fg"
                >
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="group/meta inline-flex items-center gap-1 text-muted transition-colors duration-200 hover:text-fg"
                >
                  Résumé
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover/meta:translate-x-0.5 group-hover/meta:-translate-y-0.5">
                    ↗
                  </span>
                </a>
              </li>
            </ul>
            <p className="flex flex-col gap-3.5 text-muted tabular-nums sm:self-end sm:text-right">
              <span>{profile.location}</span>
              <span>{time ? `${time} WAT` : "WAT"}</span>
            </p>
          </div>
        </div>
      </div>

      <header className="pointer-events-none fixed top-4 left-4 z-50 flex items-center gap-2.5 sm:top-5 sm:left-6 sm:gap-3">
        <a
          href="#top"
          aria-label={`${profile.name}, home`}
          className="logo-hover pointer-events-auto rounded-[10px] shadow-[0_6px_20px_-8px_rgb(0_0_0/0.35)] transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] hover:-translate-y-px active:scale-95 sm:rounded-xl"
        >
          <Monogram />
        </a>
        <button
          ref={menuBtn}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label="Open menu"
          className={`group/menu pointer-events-auto grid place-items-center ${roundBtn}`}
        >
          <span aria-hidden="true" className="flex w-[18px] flex-col items-end gap-[5px]">
            <span className="h-[1.5px] w-full rounded-full bg-current" />
            <span className="h-[1.5px] w-full origin-right scale-x-[0.6] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.2,0,0,1)] group-hover/menu:scale-x-100" />
          </span>
        </button>
      </header>

      <div className="fixed top-4 right-4 z-50 flex items-center gap-2.5 sm:top-5 sm:right-6 sm:gap-3">
        <ThemeToggle className={roundBtn} />
      </div>
    </>
  );
}
