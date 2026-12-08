export const profile = {
  name: "Ibukunoluwa James",
  initials: "IJ",
  email: "theibukunjames@gmail.com",
  location: "Lagos, Nigeria",
  timeZone: "Africa/Lagos",
  availability: "Open to backend and full-stack roles",
  resumeUrl: "/assets/Ibukunoluwa James Resume.pdf",
};

export const socialLinks = [
  {
    label: "GitHub",
    handle: "ibukunoluwa-james",
    href: "https://github.com/ibukunoluwa-james",
  },
  {
    label: "LinkedIn",
    handle: "in/ibukunoluwa-james",
    href: "https://www.linkedin.com/in/ibukunoluwa-james-0b98b0319/",
  },
];

export const navItems = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export type Project = {
  slug: string;
  title: string;
  year: string;
  context: string;
  description: string;
  role: string;
  image: string;
  alt: string;
  stack: string[];
  demo?: string;
  repo?: string;
};

export const featuredProjects: Project[] = [
  {
    slug: "solvo",
    title: "Solvo",
    year: "2026",
    context: "Personal product",
    description:
      "Cross-border payroll for Nigeria, Kenya and Ghana. Jurisdiction-aware tax across six regimes, concurrent Korapay payouts in eight currencies, and an approval step before any irreversible payout goes out.",
    role: "Full-stack engineer",
    image: "/projects/solvo.png",
    alt: "Solvo payroll dashboard",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Korapay", "JWT RBAC"],
    demo: "https://solvo-b1kd.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/solvo",
  },
  {
    slug: "revo",
    title: "Revo Platform",
    year: "2026",
    context: "Personal product",
    description:
      "Revenue collection for Nigerian states. Dual idempotency keys stop duplicate payments, Postgres triggers make finalized settlements append-only, and tenant scope comes from the token.",
    role: "Full-stack engineer",
    image: "/projects/revo.png",
    alt: "Revo platform dashboard with settlement ledger",
    stack: ["Next.js", "TypeScript", "Prisma", "Redis", "BullMQ"],
    demo: "https://revo-mvp.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo_mvp",
  },
  {
    slug: "revo-marketing",
    title: "Revo Marketing",
    year: "2026",
    context: "Personal product",
    description:
      "The marketing site for Revo: scroll-driven storytelling built with Framer Motion and Radix primitives.",
    role: "Frontend engineer",
    image: "/projects/revo-marketing.png",
    alt: "Revo marketing site hero",
    stack: ["Next.js", "Framer Motion", "Radix UI", "TypeScript"],
    demo: "https://revo-beta.vercel.app",
    repo: "https://github.com/ibukunoluwa-james/Revo",
  },
];

export const moreProjects = [
  {
    title: "Apple iPhone 15 Pro",
    summary: "A high-fidelity rebuild of Apple's marketing page with a 3D model viewer",
    stack: "React, Three.js, GSAP",
    href: "https://apple-silk-kappa.vercel.app",
  },
  {
    title: "Impact Tracker",
    summary: "Event-study backend that lines up intraday prices with macro releases",
    stack: "FastAPI, Pandas, Python",
    href: "https://github.com/ibukunoluwa-james/impact_tracker",
  },
];

export type Role = {
  period: string;
  place: string;
  title: string;
  org: string;
  summary: string;
  points: string[];
  stack: string[];
};

export const experience: Role[] = [
  {
    period: "Sep 2026 – Present",
    place: "Lagos",
    title: "Global Expansion & Payment Partnerships Intern",
    org: "Flutterwave",
    summary: "Fintech payments infrastructure across Africa and beyond.",
    points: [
      "Supporting partnership formation across rest-of-world remittance and stablecoin corridors to expand Flutterwave's payment infrastructure reach.",
      "Engaging with external organizations to enable cross-border transaction capabilities in new regions.",
    ],
    stack: [],
  },
  {
    period: "Jul 2026 – Sep 2026",
    place: "Victoria Island, Lagos",
    title: "Software Engineering Intern",
    org: "ITEX Integrated Services",
    summary:
      "One of Nigeria's CBN-licensed pioneer POS payment companies.",
    points: [
      "Implemented geofencing validation for 30,000+ active POS terminals: worked with a supervisor to diagnose incorrect GPS coordinate readings on Android devices, integrated an A-GNSS library and shipped the fix to production.",
      "Joined the Node.js team building Track Money, taking part in architecture discussions and daily standups.",
    ],
    stack: ["Node.js", "Android", "A-GNSS"],
  },
  {
    period: "Jan 2025 – Sep 2025",
    place: "Remote",
    title: "Software Developer",
    org: "Quantum Leap",
    summary: "A student-led software development agency.",
    points: [
      "Sole frontend developer on a client project: translated Figma designs into React components, page layouts, data tables and multi-step form screens, keeping the UI consistent across all views.",
    ],
    stack: ["React", "TypeScript", "Figma"],
  },
  {
    period: "Expected 2028",
    place: "Ota",
    title: "BSc Computer Science",
    org: "Covenant University",
    summary: "CGPA 4.96 / 5.00, First Class Honours.",
    points: [
      "Coursework: operating systems, data structures and algorithms, software engineering.",
      "2nd Place, Smart Challenge 2026 National Inter-University Competition.",
    ],
    stack: [],
  },
];

export const aboutParagraphs = [
  "Most of what I build is transactional. Revo settles subnational revenue into a ledger that Postgres triggers refuse to update or delete. Solvo runs payroll across six tax regimes with Decimal arithmetic and blocks irreversible payouts behind a three-phase approval.",
  "Both come from the same instinct: assume the retry, assume the failure, and make the wrong outcome impossible rather than unlikely.",
  "My background is in Computer Science at Covenant University. Before the backend pulled me in, I shipped frontend solo at Quantum Leap, Figma to React with auth-aware routing, and I still care about that half of the stack.",
  "I'm backend-leaning and full-stack, in fintech, in Lagos, and I'm open to a team that cares about building things properly.",
];

export const principles = [
  {
    title: "Make the wrong outcome impossible",
    text: "Idempotency keys, append-only ledgers and approval gates beat hoping nothing retries.",
  },
  {
    title: "Money paths first",
    text: "Settlement, payouts and webhooks get the care and the tests before anything cosmetic.",
  },
  {
    title: "Understand the whole system",
    text: "From the database trigger to the loading state, I want to know why it is built that way.",
  },
];

export const skillGroups = [
  { label: "Languages", items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL", "HTML/CSS"] },
  {
    label: "Backend",
    items: ["Node.js", "Express", "FastAPI", "REST APIs", "Prisma", "SQLAlchemy", "BullMQ", "Socket.IO"],
  },
  { label: "Data and auth", items: ["PostgreSQL", "Redis", "JWT", "RBAC"] },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Framer Motion", "GSAP", "Three.js", "Radix UI"],
  },
  {
    label: "Infrastructure",
    items: ["Docker", "Docker Compose", "GitHub Actions", "Vercel", "Netlify"],
  },
  { label: "Tools", items: ["Git and GitHub", "Figma", "Postman"] },
];
