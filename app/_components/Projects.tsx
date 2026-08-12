"use client";

import { useState } from "react";
import Image from "next/image";

const projects = [
  {
    title: "Solvo",
    description:
      "Cross-border payroll platform that settles in seconds — anywhere your team is. Runs multi-country payroll with jurisdiction-aware tax compliance (Nigeria, Kenya, Ghana), concurrent Korapay payouts across 8 currencies, and a 3-phase lifecycle that blocks irreversible payouts without approval.",
    category: "Full-stack",
    color: "#0F172A",
    image: "/projects/solvo.png",
    stack: [
      { label: "FastAPI", hi: true },
      { label: "PostgreSQL", hi: true },
      { label: "SQLAlchemy", hi: true },
      { label: "Korapay", hi: false },
      { label: "JWT RBAC", hi: false },
    ],
    featured: true,
    cols: "span 7",
    thumbH: 240,
    demo: "https://solvo-b1kd.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/solvo",
  },
  {
    title: "Revo Platform",
    description:
      "Working prototype of Revo, a subnational revenue collection platform addressing Nigeria's IGR leakage. Secure JWT auth, Prisma-backed ledger, and dashboards for ledger-level visibility.",
    category: "Full-stack",
    color: "#EDF2FB",
    image: "/projects/revo.png",
    stack: [
      { label: "Next.js", hi: true },
      { label: "TypeScript", hi: true },
      { label: "Prisma", hi: true },
      { label: "JWT", hi: false },
      { label: "Tailwind", hi: false },
    ],
    featured: false,
    cols: "span 5",
    thumbH: 180,
    demo: "https://revo-mvp.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo_mvp",
  },
  {
    title: "Apple iPhone 15 Pro",
    description:
      "High-fidelity recreation of the Apple iPhone 15 Pro marketing page — GSAP scroll-triggered animations, a synced video carousel, and an interactive 3D model viewer built with Three.js and React Three Fiber.",
    category: "Frontend",
    color: "#F5F5F7",
    image: "/projects/apple.png",
    stack: [
      { label: "React", hi: true },
      { label: "Three.js", hi: true },
      { label: "R3F", hi: true },
      { label: "GSAP", hi: false },
      { label: "Vite", hi: false },
    ],
    featured: false,
    cols: "span 4",
    thumbH: 140,
    demo: "https://apple-silk-kappa.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/apple",
  },
  {
    title: "Revo Marketing",
    description:
      "Marketing site for Revo — Nigeria's subnational revenue intelligence platform. Built with Framer Motion for scroll-driven storytelling.",
    category: "Frontend",
    color: "#0B1B3A",
    image: "/projects/revo-marketing.png",
    stack: [
      { label: "Next.js", hi: true },
      { label: "Framer Motion", hi: true },
      { label: "Radix UI", hi: false },
    ],
    featured: false,
    cols: "span 4",
    thumbH: 140,
    demo: "https://revo-beta.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo",
  },
  {
    title: "Impact Tracker",
    description:
      "High-performance FastAPI backend for event-study analytics. Anchors cross-asset intraday prices to high-impact macro release timestamps (CPI, NFP, Fed).",
    category: "Backend",
    color: "#EDFAF3",
    image: "",
    stack: [
      { label: "FastAPI", hi: true },
      { label: "Pandas", hi: true },
      { label: "Python", hi: false },
    ],
    featured: false,
    cols: "span 4",
    thumbH: 140,
    demo: "",
    repo: "https://github.com/ibukunoluwa-james/impact_tracker",
  },
];

const filters = ["All", "Full-stack", "Frontend", "Backend"];

function CSSPattern({ color }: { color: string }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: color,
        display: "grid",
        gridTemplateColumns: "repeat(6, 1fr)",
        gridTemplateRows: "repeat(3, 1fr)",
        gap: 4,
        padding: 12,
      }}
    >
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          style={{
            borderRadius: 4,
            background:
              i % 3 === 0 ? `rgba(0,0,0,0.06)` : `rgba(0,0,0,0.03)`,
          }}
        />
      ))}
    </div>
  );
}

export default function Projects() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      style={{
        background: "var(--color-background-tertiary)",
        padding: "88px 52px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      {/* Section Header */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div
          style={{
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: 1.4,
            color: "#C95A14",
            textTransform: "uppercase",
            marginBottom: 12,
          }}
        >
          PROJECTS
        </div>
        <h2
          style={{
            fontSize: 42,
            fontWeight: 500,
            letterSpacing: -1.8,
            margin: "0 0 12px",
          }}
        >
          Things I&apos;ve built
        </h2>
        <p
          style={{
            fontSize: 15,
            color: "var(--color-text-secondary)",
            margin: 0,
          }}
        >
          A selection of projects across design and development
        </p>
      </div>

      {/* Filter Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 8,
          marginBottom: 44,
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            style={{
              fontSize: 12,
              padding: "7px 18px",
              borderRadius: 999,
              border:
                active === f
                  ? "0.5px solid #C95A14"
                  : "0.5px solid var(--color-border-tertiary)",
              background: active === f ? "#C95A14" : "var(--color-background-secondary)",
              color: active === f ? "white" : "var(--color-text-secondary)",
              cursor: "pointer",
              fontFamily: "inherit",
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Bento Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: 16,
        }}
        className="projects-grid"
      >
        {filtered.map((project) => (
          <div
            key={project.title}
            style={{
              gridColumn: project.cols,
              background: "var(--color-background-primary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 16,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
            className="project-tile"
          >
            {/* Thumbnail */}
            <div
              style={{
                height: project.thumbH,
                position: "relative",
                overflow: "hidden",
                background: project.color,
              }}
            >
              {project.image ? (
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1200px) 50vw, 600px"
                  style={{ objectFit: "cover", objectPosition: "top" }}
                />
              ) : (
                <CSSPattern color={project.color} />
              )}

              {/* Category tag */}
              <span
                style={{
                  position: "absolute",
                  bottom: 10,
                  left: 10,
                  fontSize: 11,
                  background: "white",
                  border: "0.5px solid var(--color-border-tertiary)",
                  borderRadius: 999,
                  padding: "3px 10px",
                }}
              >
                {project.category}
              </span>

              {/* Featured badge */}
              {project.featured && (
                <span
                  style={{
                    position: "absolute",
                    top: 10,
                    left: 10,
                    fontSize: 11,
                    background: "#C95A14",
                    color: "white",
                    borderRadius: 999,
                    padding: "5px 12px",
                  }}
                >
                  Featured
                </span>
              )}
            </div>

            {/* Body */}
            <div
              style={{
                padding: project.featured ? 22 : 18,
                flex: 1,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: project.featured ? 20 : 15,
                  fontWeight: 500,
                  marginBottom: project.description ? 8 : 0,
                }}
              >
                {project.title}
              </div>
              {project.description && (
                <p
                  style={{
                    fontSize: 13,
                    color: "var(--color-text-secondary)",
                    lineHeight: 1.7,
                    flex: 1,
                    margin: 0,
                  }}
                  className={
                    !project.featured && project.cols.includes("4")
                      ? "hide-on-desktop"
                      : ""
                  }
                >
                  {project.description}
                </p>
              )}
            </div>

            {/* Footer */}
            <div
              style={{
                padding: "0 18px 18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {project.stack.map((s) => (
                  <span
                    key={s.label}
                    style={{
                      fontSize: 11,
                      borderRadius: 999,
                      padding: "4px 10px",
                      background: s.hi
                        ? "#FDF0E8"
                        : "var(--color-background-secondary)",
                      color: s.hi ? "#7A3209" : "var(--color-text-secondary)",
                      border: `0.5px solid ${
                        s.hi ? "#F4C99A" : "var(--color-border-tertiary)"
                      }`,
                    }}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
              <a
                href={project.demo || project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title}`}
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: "50%",
                  border: "0.5px solid var(--color-border-tertiary)",
                  background: "var(--color-background-secondary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginLeft: 12,
                  flexShrink: 0,
                  textDecoration: "none",
                }}
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="var(--color-text-secondary)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M1 11L11 1M11 1H3M11 1V9" />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* View All Button */}
      <div style={{ textAlign: "center", marginTop: 36 }}>
        <a
          href="https://github.com/ibukunoluwa-james"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "12px 32px",
            fontSize: 14,
            borderRadius: 999,
            border: "0.5px solid var(--color-border-primary)",
            color: "var(--color-text-primary)",
            textDecoration: "none",
            background: "transparent",
          }}
        >
          View all on GitHub
        </a>
      </div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .projects-grid { grid-template-columns: 1fr !important; }
          .project-tile { grid-column: span 1 !important; }
          .hide-on-desktop { display: block !important; }
          section#projects { padding: 64px 24px !important; }
        }
      `}</style>
    </section>
  );
}
