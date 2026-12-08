import ui from "./ui.module.css";
import styles from "./resume.module.css";

type Entry = {
  role: string;
  date: string;
  org: string;
  description: string;
};

const work: Entry[] = [
  {
    role: "Software Engineer Intern",
    date: "Jul 2026 — Present",
    org: "ITEX Integrated Services · FinTech, Lagos",
    description:
      "On the Node.js team building Track Money at one of Nigeria's pioneer POS and digital payment companies, licensed by the Central Bank of Nigeria. In architecture discussions and daily standups, seeing how a production fintech backend is designed and operated at scale.",
  },
  {
    role: "Software Developer",
    date: "Jan 2025 — Sep 2025",
    org: "Quantum Leap · Remote",
    description:
      "Sole frontend developer on a client product: Figma to React components, page layouts, data tables and multi-step forms, kept consistent across every view. Built auth-aware views and protected routing — login, logout and session persistence against the backend API — and worked with the project lead when designs changed mid-build.",
  },
];

const education: Entry[] = [
  {
    role: "BSc Computer Science",
    date: "Expected 2028",
    org: "Covenant University, Ota",
    description:
      "4.96 / 5.00, First Class Honours. Coursework: operating systems, data structures and algorithms, software engineering.",
  },
];

const leadership = [
  {
    role: "Student Council Representative",
    org: "Covenant University",
    description:
      "Represented the student body in faculty meetings and coordinated between students and administration.",
  },
  {
    role: "Course Representative, Computer Science",
    org: "Covenant University",
    description:
      "Liaised between classmates and lecturers and coordinated course logistics for a cohort of 180+ students.",
  },
];

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <ol className={styles.timeline}>
      {entries.map((entry) => (
        <li key={entry.role} className={styles.entry}>
          <span className={styles.marker} aria-hidden="true" />
          <div className={styles.entryHead}>
            <h4 className={styles.entryRole}>{entry.role}</h4>
            <span className={styles.entryDate}>{entry.date}</span>
          </div>
          <p className={styles.entryOrg}>{entry.org}</p>
          <p className={styles.entryText}>{entry.description}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Resume() {
  return (
    <section id="resume" className={ui.sectionTinted}>
      <div className={ui.shell}>
        <div className={styles.header}>
          <header className={ui.head}>
            <p className={ui.eyebrow}>Resume</p>
            <h2 className={ui.title}>Experience and background</h2>
            <p className={ui.lede}>
              Where I&apos;ve worked, what I&apos;ve studied, and where I&apos;ve led.
            </p>
          </header>

          <a
            className={`${ui.btn} ${ui.btnPrimary} ${styles.download}`}
            href="/assets/Ibukunoluwa James Resume.pdf"
            download
          >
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
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download CV
          </a>
        </div>

        <div className={styles.grid}>
          {/* The stack lives in About only; the CV download has the full list. */}
          <div className={styles.column}>
            <div className={styles.group}>
              <h3 className={`${ui.subTitle} ${styles.groupHeading}`}>
                Work experience
              </h3>
              <Timeline entries={work} />
            </div>

            <div className={styles.group}>
              <h3 className={`${ui.subTitle} ${styles.groupHeading}`}>
                Education
              </h3>
              <Timeline entries={education} />
            </div>
          </div>

          <div className={styles.group}>
            <h3 className={`${ui.subTitle} ${styles.groupHeading}`}>
              Leadership
            </h3>
            <ul className={styles.leadList}>
              {leadership.map((item) => (
                <li key={item.role} className={styles.leadItem}>
                  <h4 className={styles.leadRole}>{item.role}</h4>
                  <p className={styles.leadOrg}>{item.org}</p>
                  <p className={styles.leadText}>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
