"use client";

import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import Reveal from "./Reveal";
import { Container } from "./ui";
import { profile, socialLinks } from "./data";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? "";
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? "";
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? "";

const topics = ["Full-time role", "Contract work", "Something else"];
type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-xl border border-line bg-surface px-4 py-3 text-base text-fg placeholder:text-muted/70 transition-colors duration-150 hover:border-muted/50 focus:border-accent focus:outline-none";

function LagosTime() {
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
  return (
    <p className="mt-6 text-sm text-muted">
      {time ? (
        <>
          It&apos;s <span className="text-fg tabular-nums">{time}</span> in Lagos (WAT, UTC+1).
        </>
      ) : (
        "Based in Lagos (WAT, UTC+1)."
      )}
    </p>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
      setStatus("error");
      setError("Please add your name, a valid email and a short message.");
      return;
    }
    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      setError(`The form isn't connected yet. Email ${profile.email} and it will reach me.`);
      return;
    }

    setStatus("sending");
    setError("");
    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          subject: String(data.get("topic") ?? "") || "Portfolio contact",
          message,
        },
        { publicKey: PUBLIC_KEY }
      );
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong. Try again.");
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line bg-surface/40 py-20 md:py-32">
      <Container>
        <Reveal>
          <h2
            id="contact-title"
            className="max-w-4xl font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.98] tracking-[-0.03em] text-balance"
          >
            Have a role in mind? Let&apos;s talk.
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted md:text-lg">
            Open to full-time and contract roles, remote or in Lagos. Email is the fastest way to reach me.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="font-display text-2xl tracking-[-0.02em] underline decoration-line decoration-1 underline-offset-8 transition-colors duration-200 hover:text-muted hover:decoration-muted md:text-4xl"
            >
              {profile.email}
            </a>
            <button
              type="button"
              onClick={copy}
              aria-label="Copy email address"
              className="inline-flex min-h-10 min-w-[4.5rem] items-center justify-center rounded-full border border-line bg-surface px-4 text-sm font-medium transition-[border-color,transform] duration-150 hover:border-muted/60 active:scale-95"
            >
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-14 border-t border-line pt-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <h3 className="font-display text-2xl tracking-[-0.02em]">Elsewhere</h3>
            <ul className="mt-5 border-t border-line">
              {[
                ...socialLinks.map((l) => ({ label: l.label, value: l.handle, href: l.href })),
                { label: "Résumé", value: "Download PDF", href: profile.resumeUrl },
              ].map((l) => (
                <li key={l.label} className="border-b border-line">
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-baseline justify-between gap-4 py-3.5"
                  >
                    <span className="font-display text-lg transition-colors duration-200 group-hover:text-muted">
                      {l.label}
                    </span>
                    <span className="truncate text-sm text-muted">{l.value}</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <LagosTime />
          </Reveal>

          <Reveal className="lg:col-span-7 lg:col-start-6" delay={0.1}>
            <h3 className="font-display text-2xl tracking-[-0.02em]">Send a message</h3>
            <p className="mt-2 text-base text-muted">Tell me about the role or project, and I&apos;ll get back to you.</p>
            <form onSubmit={submit} noValidate className="mt-7 flex flex-col gap-5">
              <fieldset>
                <legend className="mb-2.5 text-sm text-muted">What&apos;s this about?</legend>
                <div className="flex flex-wrap gap-2">
                  {topics.map((t, i) => (
                    <label key={t} className="cursor-pointer">
                      <input type="radio" name="topic" value={t} defaultChecked={i === 0} className="peer sr-only" />
                      <span className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface px-4 text-sm font-medium text-muted transition-colors duration-150 hover:border-muted/60 peer-checked:border-fg peer-checked:bg-fg peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent">
                        {t}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm text-muted">Name</label>
                  <input id="contact-name" name="name" autoComplete="name" className={field} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm text-muted">Email</label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" className={field} />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm text-muted">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="The role or project, and how I can help"
                  className={`${field} resize-y`}
                />
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex min-h-11 items-center justify-center rounded-full bg-fg px-6 text-sm font-medium text-bg transition-[background-color,transform] duration-150 hover:bg-fg/85 active:scale-[0.97] disabled:opacity-60"
                >
                  {status === "sending" ? "Sending…" : "Send message"}
                </button>
                <div aria-live="polite" className="text-sm">
                  {status === "sent" ? (
                    <span className="text-success">Thanks, your message is on its way.</span>
                  ) : null}
                  {status === "error" ? <span className="text-red-500 dark:text-red-400">{error}</span> : null}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
