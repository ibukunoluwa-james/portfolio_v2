import { ArrowUpRight, ButtonLink } from "./ui";
import HeroCanvas from "./HeroCanvas";
import { profile } from "./data";

const lines = [
  { text: "Backend engineer", tone: "text-fg" },
  { text: "building payments and", tone: "text-fg" },
  { text: "fintech infrastructure.", tone: "text-muted" },
];

const places = [
  { label: "Now", name: "Flutterwave", detail: "Global expansion and payment partnerships intern", href: "#experience" },
  { label: "Built", name: "Solvo", detail: "Cross-border payroll, solo", href: "#work" },
  { label: "Built", name: "Revo", detail: "Revenue collection for states", href: "#work" },
  { label: "Past", name: "ITEX", detail: "Software engineering intern, POS geofencing", href: "#experience" },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
    >
      <HeroCanvas />
      <div className="mx-auto relative flex w-full max-w-[88rem] flex-1 flex-col px-5 pt-28 pb-10 sm:px-8 md:pt-32 md:pb-12 lg:px-12">
        <div
          className="hero-fade flex flex-wrap items-center gap-x-4 gap-y-2"
          style={{ "--d": "0.05s" } as React.CSSProperties}
        >
          <p className="text-sm text-muted">
            {profile.name}. Based in Lagos, Nigeria, and open to remote work.
          </p>
        </div>

        <div className="flex flex-1 items-center py-10 md:py-12">
          <h1
            id="hero-title"
            className="font-display text-[clamp(2.75rem,7.4vw,8rem)] leading-[0.96] font-semibold tracking-[-0.02em]"
          >
            {lines.map((line, i) => (
              <span
                key={line.text}
                className="hero-line block overflow-hidden pb-[0.06em]"
                style={{ "--n": i } as React.CSSProperties}
              >
                <span className={line.tone}>{line.text}</span>
              </span>
            ))}
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-10 border-t border-line pt-8 lg:grid-cols-12 lg:gap-12">
          <div
            className="hero-fade lg:col-span-5"
            style={{ "--d": "0.7s" } as React.CSSProperties}
          >
            <p className="max-w-lg text-lg leading-relaxed text-pretty text-muted">
              I&apos;m Ibukunoluwa. I build the parts of a payment system that
              can&apos;t afford to be wrong: append-only ledgers, idempotent
              settlement and payroll tax that has to be right in three countries
              at once. I&apos;m currently an intern at Flutterwave, and I
              previously shipped a geofencing fix for 30,000+ POS terminals at
              ITEX.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href="#work">See my work</ButtonLink>
              <ButtonLink href="#contact" variant="secondary">
                Hire me
              </ButtonLink>
            </div>
          </div>

          <ul
            className="hero-fade lg:col-span-6 lg:col-start-7"
            aria-label="Where I work and what I've built"
            style={{ "--d": "0.85s" } as React.CSSProperties}
          >
            {places.map((p) => (
              <li
                key={p.name}
                className="border-b border-line first:border-t lg:first:border-t-0"
              >
                <a
                  href={p.href}
                  className="group grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-baseline gap-x-4 py-3.5"
                >
                  <span className="text-sm text-muted">{p.label}</span>
                  <span className="min-w-0">
                    <span className="font-display text-xl tracking-[-0.01em] transition-colors duration-200 group-hover:text-muted md:text-2xl">
                      {p.name}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted sm:mt-0 sm:ml-3 sm:inline">
                      {p.detail}
                    </span>
                  </span>
                  <ArrowUpRight className="size-4 text-muted transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
