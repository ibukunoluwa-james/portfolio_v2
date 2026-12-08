import Image from "next/image";
import ui from "./ui.module.css";
import styles from "./projects.module.css";

type Project = {
  title: string;
  description: string;
  category: "Full-stack" | "Frontend" | "Backend";
  image: string;
  stack: string[];
  metrics: string[];
  demo: string;
  repo: string;
};

// Descriptions are written to length (~25 words) rather than clamped, so the
// detail that sells each project is never the part that gets cut off.
const projects: Project[] = [
  {
    title: "Solvo",
    description:
      "Cross-border payroll for Nigeria, Kenya and Ghana. Jurisdiction-aware tax, concurrent Korapay payouts, and an approval step before any irreversible payout goes out.",
    category: "Full-stack",
    image: "/projects/solvo.png",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Korapay", "JWT RBAC"],
    metrics: ["8 currencies", "6 tax regimes", "35 endpoints"],
    demo: "https://solvo-b1kd.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/solvo",
  },
  {
    title: "Revo Platform",
    description:
      "Revenue collection for Nigerian states. Dual idempotency keys stop duplicate payments, Postgres triggers make finalized settlements append-only, and tenant scope comes from the token.",
    category: "Full-stack",
    image: "/projects/revo.png",
    stack: ["Next.js", "TypeScript", "Prisma", "Redis", "BullMQ"],
    metrics: ["<200ms under failure", "append-only ledger"],
    demo: "https://revo-mvp.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo_mvp",
  },
  {
    title: "Apple iPhone 15 Pro",
    description:
      "A high-fidelity rebuild of Apple's marketing page: GSAP scroll triggers, a synced video carousel and a 3D model viewer.",
    category: "Frontend",
    image: "/projects/apple.png",
    stack: ["React", "Three.js", "R3F", "GSAP"],
    metrics: [],
    demo: "https://apple-silk-kappa.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/apple",
  },
  {
    title: "Revo Marketing",
    description:
      "The marketing site for Revo — scroll-driven storytelling built with Framer Motion and Radix primitives.",
    category: "Frontend",
    image: "/projects/revo-marketing.png",
    stack: ["Next.js", "Framer Motion", "Radix UI"],
    metrics: [],
    demo: "https://revo-beta.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo",
  },
  {
    title: "Impact Tracker",
    description:
      "Event-study backend that lines up intraday cross-asset prices with macro release times, to measure what a CPI or NFP print actually did.",
    category: "Backend",
    image: "",
    stack: ["FastAPI", "Pandas", "Python"],
    metrics: ["CPI · NFP · Fed windows"],
    demo: "",
    repo: "https://github.com/ibukunoluwa-james/impact_tracker",
  },
];

/**
 * Fills every row of the 12-column grid so the layout never leaves a hole.
 * Rows are [7,5] while four or more remain, then a plan for the 1–3 left.
 */
function planSpans(count: number): number[] {
  const remainder: Record<number, number[]> = {
    1: [12],
    2: [7, 5],
    3: [4, 4, 4],
  };
  const spans: number[] = [];
  let left = count;

  while (left >= 4) {
    spans.push(7, 5);
    left -= 2;
  }
  if (left > 0) spans.push(...remainder[left]);

  return spans;
}

const spans = planSpans(projects.length);

function ArrowIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="8 7 17 7 17 16" />
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className={ui.sectionTinted}>
      <div className={ui.shell}>
        <header className={ui.head}>
          <p className={ui.eyebrow}>Work</p>
          <h2 className={ui.title}>Five things I&apos;ve shipped</h2>
          <p className={ui.lede}>
            Payments, revenue collection, market data — and one very enjoyable
            Apple clone.
          </p>
        </header>

        <ul className={styles.grid}>
          {projects.map((project, index) => {
            const span = spans[index] ?? 4;
            const isLead = span >= 7;
            // The whole tile opens the primary destination; the repo gets its
            // own button only when the primary is the live demo.
            const primary = project.demo || project.repo;

            return (
              <li
                key={project.title}
                className={styles.tile}
                style={{ "--span": span } as React.CSSProperties}
              >
                <div className={styles.thumb}>
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt=""
                      fill
                      sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 700px"
                      className={styles.thumbImage}
                    />
                  ) : (
                    <div className={styles.thumbFallback} aria-hidden="true">
                      <span className={styles.fallbackData}>
                        CPI 08:30 · NFP 08:30 · FOMC 14:00
                      </span>
                      <span className={styles.fallbackTitle}>
                        {project.title}
                      </span>
                    </div>
                  )}
                  <span className={styles.category}>{project.category}</span>
                </div>

                <div className={styles.body}>
                  <h3 className={isLead ? styles.titleLead : styles.title}>
                    <a
                      className={styles.tileLink}
                      href={primary}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                      <span className="visually-hidden">
                        {project.demo ? " — live demo" : " — source code"}
                      </span>
                    </a>
                    <span className={styles.arrow}>
                      <ArrowIcon />
                    </span>
                  </h3>
                  <p className={styles.desc}>{project.description}</p>

                  {project.metrics.length > 0 && (
                    <ul className={ui.metrics}>
                      {project.metrics.map((metric) => (
                        <li key={metric} className={ui.metric}>
                          {metric}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className={styles.footer}>
                  <ul className={styles.stack}>
                    {project.stack.map((item) => (
                      <li key={item} className={ui.pill}>
                        {item}
                      </li>
                    ))}
                  </ul>

                  {project.demo && (
                    <a
                      className={`${ui.btnSmall} ${styles.repo}`}
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Code
                      <span className="visually-hidden">
                        {" "}
                        for {project.title}
                      </span>
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>

        <div className={styles.more}>
          <a
            className={`${ui.btn} ${ui.btnGhost}`}
            href="https://github.com/ibukunoluwa-james"
            target="_blank"
            rel="noopener noreferrer"
          >
            Everything else on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
