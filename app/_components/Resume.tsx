const workExperience = [
  {
    role: "Software Engineer Intern",
    date: "Jul 2026 – Present",
    company: "ITEX Integrated Services · FinTech, Lagos",
    description:
      "Embedded in the Node.js team building Track Money, a payment platform at one of Nigeria's pioneer POS and digital payment companies, licensed by the Central Bank of Nigeria. Participating in architecture discussions and daily standups, gaining direct exposure to how a production-grade fintech backend is designed and operated at scale.",
  },
  {
    role: "Software Developer",
    date: "Jan 2025 – Sep 2025",
    company: "Quantum Leap · Remote",
    description:
      "Built the frontend for a client project as the sole frontend developer: translated Figma designs into React components, page layouts, data tables, and multi-step form screens, keeping the UI consistent across all views. Implemented auth-aware views and protected routing, wiring login, logout, and session persistence flows against the backend API. Worked directly with the project lead to clarify requirements and adjust implementation when designs changed mid-build.",
  },
];

const education = [
  {
    role: "BSc Computer Science",
    date: "Expected 2028",
    company: "Covenant University, Ota",
    description:
      "CGPA: 4.96 / 5.00 — First Class Honours. Relevant coursework: Operating Systems, Data Structures & Algorithms, Software Engineering.",
  },
];

const techSkills = [
  { name: "TypeScript / JavaScript", pct: 90 },
  { name: "Python", pct: 82 },
  { name: "React / Next.js", pct: 88 },
  { name: "Express.js / Node.js", pct: 85 },
  { name: "FastAPI", pct: 80 },
  { name: "SQL / PostgreSQL", pct: 82 },
  { name: "Rust", pct: 65 },
  { name: "HTML / CSS", pct: 92 },
];

const toolsHighlighted = [
  "Git & GitHub",
  "Vercel",
  "Netlify",
];

const toolsNeutral = [
  "Docker",
  "Docker Compose",
  "GitHub Actions",
  "Redis",
  "BullMQ",
  "Prisma",
  "SQLAlchemy",
  "Socket.IO",
];

const softSkills = [
  "Problem-solving",
  "Adaptability",
  "Communication",
  "Teamwork",
  "Attention to detail",
  "Self-directed",
];

const leadership = [
  {
    role: "Student Council Representative",
    company: "Covenant University",
    description:
      "Represented the student body in faculty meetings and coordinated between students and university administration.",
  },
  {
    role: "Course Representative, Computer Science",
    company: "Covenant University",
    description:
      "Liaised between classmates and lecturers, organized study groups, and coordinated course logistics for a cohort of 180+ students.",
  },
];

function TimelineItem({
  item,
  isLast,
}: {
  item: (typeof workExperience)[0];
  isLast: boolean;
}) {
  return (
    <div style={{ display: "flex", gap: 16, marginBottom: isLast ? 0 : 24 }}>
      {/* Dot + line */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 4,
        }}
      >
        <div
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            background: "#C95A14",
            border: "2px solid #FDF0E8",
            flexShrink: 0,
          }}
        />
        {!isLast && (
          <div
            style={{
              width: 1,
              flex: 1,
              background: "var(--color-border-tertiary)",
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* Card */}
      <div
        style={{
          flex: 1,
          background: "var(--color-background-secondary)",
          border: "0.5px solid var(--color-border-tertiary)",
          borderRadius: 12,
          padding: "16px 18px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <span style={{ fontSize: 14, fontWeight: 500 }}>{item.role}</span>
          <span
            style={{
              fontSize: 11,
              color: "var(--color-text-tertiary)",
              whiteSpace: "nowrap",
              marginLeft: 12,
            }}
          >
            {item.date}
          </span>
        </div>
        <div
          style={{
            fontSize: 12,
            color: "#C95A14",
            fontWeight: 500,
            marginBottom: 8,
          }}
        >
          {item.company}
        </div>
        <div
          style={{
            fontSize: 12,
            color: "var(--color-text-secondary)",
            lineHeight: 1.7,
          }}
        >
          {item.description}
        </div>
      </div>
    </div>
  );
}

function TimelineHeading({ text }: { text: string }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 20,
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 500, whiteSpace: "nowrap" }}>
        {text}
      </span>
      <div
        style={{
          flex: 1,
          height: 0.5,
          background: "var(--color-border-tertiary)",
        }}
      />
    </div>
  );
}

export default function Resume() {
  return (
    <section
      id="resume"
      style={{
        background: "var(--color-background-primary)",
        padding: "88px 52px",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: 48,
          flexWrap: "wrap",
          gap: 20,
        }}
      >
        <div>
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
            RESUME
          </div>
          <h2
            style={{
              fontSize: 42,
              fontWeight: 500,
              letterSpacing: -1.8,
              margin: "0 0 12px",
            }}
          >
            Experience &amp; background
          </h2>
          <p
            style={{
              fontSize: 15,
              color: "var(--color-text-secondary)",
              margin: 0,
            }}
          >
            My journey — where I&apos;ve worked, studied, and what I bring
          </p>
        </div>

        <a
          href="/assets/Ibukunoluwa James Resume.pdf"
          download
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#C95A14",
            color: "white",
            borderRadius: 999,
            padding: "11px 22px",
            fontSize: 13,
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download CV
        </a>
      </div>

      {/* Two Column Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.1fr) minmax(0, 1fr)",
          gap: 32,
        }}
        className="resume-grid"
      >
        {/* Left Column — Timeline */}
        <div>
          <TimelineHeading text="Work experience" />
          {workExperience.map((item, i) => (
            <TimelineItem
              key={item.role}
              item={item}
              isLast={i === workExperience.length - 1}
            />
          ))}

          <div style={{ marginTop: 36 }}>
            <TimelineHeading text="Education" />
            {education.map((item, i) => (
              <TimelineItem
                key={item.role}
                item={item}
                isLast={i === education.length - 1}
              />
            ))}
          </div>
        </div>

        {/* Right Column — Skills Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Card 1 — Technical Proficiency */}
          <div
            style={{
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>
              Technical proficiency
            </div>
            {techSkills.map((skill, i) => (
              <div
                key={skill.name}
                style={{ marginBottom: i < techSkills.length - 1 ? 14 : 0 }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 6,
                  }}
                >
                  <span style={{ fontSize: 13, color: "var(--color-text-primary)" }}>
                    {skill.name}
                  </span>
                  <span style={{ fontSize: 13, color: "var(--color-text-tertiary)" }}>
                    {skill.pct}%
                  </span>
                </div>
                <div
                  style={{
                    height: 3,
                    background: "var(--color-border-tertiary)",
                    borderRadius: 999,
                  }}
                >
                  <div
                    style={{
                      height: 3,
                      width: `${skill.pct}%`,
                      background: "#C95A14",
                      borderRadius: 999,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Card 2 — Tools & Workflow */}
          <div
            style={{
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>
              Tools &amp; workflow
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 7 }}>
              {toolsHighlighted.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    borderRadius: 999,
                    padding: "4px 10px",
                    background: "#FDF0E8",
                    color: "#7A3209",
                    border: "0.5px solid #F4C99A",
                  }}
                >
                  {t}
                </span>
              ))}
              {toolsNeutral.map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 11,
                    borderRadius: 999,
                    padding: "4px 10px",
                    background: "var(--color-background-primary)",
                    color: "var(--color-text-secondary)",
                    border: "0.5px solid var(--color-border-tertiary)",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Card 3 — Soft Skills */}
          <div
            style={{
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>
              Soft skills
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 8,
              }}
            >
              {softSkills.map((s) => (
                <div
                  key={s}
                  style={{
                    background: "var(--color-background-primary)",
                    border: "0.5px solid var(--color-border-tertiary)",
                    borderRadius: 8,
                    padding: "8px 12px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#C95A14",
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 12,
                      color: "var(--color-text-secondary)",
                    }}
                  >
                    {s}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 4 — Leadership */}
          <div
            style={{
              background: "var(--color-background-secondary)",
              border: "0.5px solid var(--color-border-tertiary)",
              borderRadius: 12,
              padding: 22,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 16 }}>
              Leadership
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {leadership.map((l) => (
                <div key={l.role}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 4,
                    }}
                  >
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{l.role}</span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#C95A14",
                      fontWeight: 500,
                      marginBottom: 4,
                    }}
                  >
                    {l.company}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--color-text-secondary)",
                      lineHeight: 1.7,
                    }}
                  >
                    {l.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      </div>

      <style>{`
        @media (max-width: 767px) {
          .resume-grid { grid-template-columns: 1fr !important; }
          section#resume { padding: 64px 24px !important; }
        }
      `}</style>
    </section>
  );
}
