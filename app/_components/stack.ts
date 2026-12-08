export type Family = "lang" | "runtime" | "data" | "infra";

export type ProjectKey =
  | "solvo"
  | "revo"
  | "revoMarketing"
  | "impact"
  | "apple"
  | "quantum"
  | "itex"
  | "site";

export type Element = {
  symbol: string;
  name: string;
  family: Family;
  /** What the technology is — general, not a claim about me. */
  about: string;
  /** How I've used it. Only written where the work on this page backs it up. */
  use?: string;
  /** Where it shipped. Empty means "worked with". */
  shipped: ProjectKey[];
  /** Touches every project (Git, hosting) — left out of "shipped alongside"
      lists, where it would only add noise. */
  everywhere?: boolean;
};

export const families: { id: Family; label: string }[] = [
  { id: "lang", label: "Languages" },
  { id: "runtime", label: "Frameworks & runtimes" },
  { id: "data", label: "Data" },
  { id: "infra", label: "Infra & tools" },
];

export const familyLabel = Object.fromEntries(
  families.map((family) => [family.id, family.label])
) as Record<Family, string>;

export const projects: Record<ProjectKey, { label: string; href?: string }> = {
  solvo: { label: "Solvo", href: "https://solvo-b1kd.vercel.app" },
  revo: { label: "Revo", href: "https://revo-mvp.vercel.app" },
  revoMarketing: { label: "Revo Marketing", href: "https://revo-beta.vercel.app" },
  impact: {
    label: "Impact Tracker",
    href: "https://github.com/ibukunoluwa-james/impact_tracker",
  },
  apple: { label: "Apple clone", href: "https://apple-silk-kappa.vercel.app" },
  quantum: { label: "Quantum Leap" },
  itex: { label: "ITEX" },
  site: { label: "This site" },
};

const repos: ProjectKey[] = ["solvo", "revo", "revoMarketing", "apple", "impact"];
const liveDemos: ProjectKey[] = ["solvo", "revo", "revoMarketing", "apple", "site"];

// Listed in slot order (see `slots` in PeriodicTable), so families stay
// contiguous in the table.
export const elements: Element[] = [
  {
    symbol: "Ts",
    name: "TypeScript",
    family: "lang",
    about: "JavaScript with a static type system, compiled to plain JavaScript.",
    use: "Revo end to end, the Revo marketing site, and this portfolio.",
    shipped: ["revo", "revoMarketing", "site"],
  },
  {
    symbol: "Py",
    name: "Python",
    family: "lang",
    about: "General-purpose language, strong for data work and readable backend code.",
    use: "Solvo's payroll engine — Decimal arithmetic for tax across six regimes — and Impact Tracker's analytics backend.",
    shipped: ["solvo", "impact"],
  },
  {
    symbol: "Js",
    name: "JavaScript",
    family: "lang",
    about: "The language of the web platform, in the browser and on the server.",
    shipped: [],
  },
  {
    symbol: "Sq",
    name: "SQL",
    family: "lang",
    about: "The query language of relational databases.",
    use: "The Postgres triggers in Revo that refuse UPDATE and DELETE on finalized settlements.",
    shipped: ["revo"],
  },
  {
    symbol: "Rs",
    name: "Rust",
    family: "lang",
    about: "Systems language with memory safety checked at compile time and no garbage collector.",
    shipped: [],
  },
  {
    symbol: "Hc",
    name: "HTML & CSS",
    family: "lang",
    about: "The structure and styling layers of every web page.",
    use: "This site — hand-written CSS Modules on a design-token system.",
    shipped: ["site"],
  },

  {
    symbol: "Nd",
    name: "Node.js",
    family: "runtime",
    about: "JavaScript runtime for servers, built on Chrome's V8 engine.",
    use: "Revo's backend, and the Node.js team building Track Money at ITEX.",
    shipped: ["revo", "itex"],
  },
  {
    symbol: "Ex",
    name: "Express",
    family: "runtime",
    about: "Minimal HTTP framework for Node.js: routing and middleware.",
    use: "The HTTP layer for Node services at Revo and ITEX.",
    shipped: ["revo", "itex"],
  },
  {
    symbol: "Re",
    name: "React",
    family: "runtime",
    about: "Library for building user interfaces out of components.",
    use: "Solo frontend at Quantum Leap — Figma to React, auth-aware routing, session persistence — and the Apple page rebuild with React Three Fiber.",
    shipped: ["quantum", "apple"],
  },
  {
    symbol: "Nx",
    name: "Next.js",
    family: "runtime",
    about: "React framework with routing, server rendering and a build pipeline.",
    use: "Revo Platform, the Revo marketing site, and this portfolio.",
    shipped: ["revo", "revoMarketing", "site"],
  },
  {
    symbol: "Fa",
    name: "FastAPI",
    family: "runtime",
    about: "Python web framework that builds APIs from type hints and generates OpenAPI docs.",
    use: "Solvo's 35-endpoint payroll API and Impact Tracker's analytics backend.",
    shipped: ["solvo", "impact"],
  },
  {
    symbol: "So",
    name: "Socket.IO",
    family: "runtime",
    about: "Real-time, event-based communication over WebSockets, with fallbacks.",
    shipped: [],
  },

  {
    symbol: "Pg",
    name: "PostgreSQL",
    family: "data",
    about: "Open-source relational database with strong consistency, constraints and triggers.",
    use: "Revo's append-only settlement ledger and Solvo's payroll data.",
    shipped: ["revo", "solvo"],
  },
  {
    symbol: "Rd",
    name: "Redis",
    family: "data",
    about: "In-memory key-value store, used for caching, queues and rate limits.",
    use: "The store behind Revo's BullMQ job queues.",
    shipped: ["revo"],
  },
  {
    symbol: "Bq",
    name: "BullMQ",
    family: "data",
    about: "Redis-backed job queue for Node.js, with retries, delays and concurrency control.",
    use: "Revo's background jobs.",
    shipped: ["revo"],
  },
  {
    symbol: "Pr",
    name: "Prisma",
    family: "data",
    about: "Type-safe ORM for Node.js and TypeScript with a schema-first data model.",
    use: "Revo's ORM over PostgreSQL.",
    shipped: ["revo"],
  },
  {
    symbol: "Sa",
    name: "SQLAlchemy",
    family: "data",
    about: "Python SQL toolkit and ORM.",
    use: "Solvo's ORM over PostgreSQL.",
    shipped: ["solvo"],
  },
  {
    symbol: "Pd",
    name: "Pandas",
    family: "data",
    about: "Python library for tabular data and time series.",
    use: "Impact Tracker — lining up intraday prices with macro release timestamps.",
    shipped: ["impact"],
  },

  {
    symbol: "Dk",
    name: "Docker",
    family: "infra",
    about: "Packages an app and its dependencies into a container that runs the same everywhere.",
    shipped: [],
  },
  {
    symbol: "Dc",
    name: "Docker Compose",
    family: "infra",
    about: "Defines and runs multi-container setups — app, database, cache — from one file.",
    shipped: [],
  },
  {
    symbol: "Ga",
    name: "GitHub Actions",
    family: "infra",
    about: "CI/CD built into GitHub: tests and deploys on every push.",
    shipped: [],
  },
  {
    symbol: "Gt",
    name: "Git",
    family: "infra",
    about: "Distributed version control.",
    use: "Version control for every project linked from this page.",
    shipped: repos,
    everywhere: true,
  },
  {
    symbol: "Gh",
    name: "GitHub",
    family: "infra",
    about: "Hosting for Git repositories, code review and collaboration.",
    use: "Hosts every repository linked from this page.",
    shipped: repos,
    everywhere: true,
  },
  {
    symbol: "Ve",
    name: "Vercel",
    family: "infra",
    about: "Hosting platform for frontend and Next.js apps, with preview deploys.",
    use: "Hosts every live demo on this page, and this site.",
    shipped: liveDemos,
    everywhere: true,
  },
  {
    symbol: "Nt",
    name: "Netlify",
    family: "infra",
    about: "Hosting for static sites and frontend apps.",
    shipped: [],
  },
];

/** Other elements that shipped in the same projects, most overlap first. */
export function shippedAlongside(element: Element, limit = 4): Element[] {
  if (element.shipped.length === 0 || element.everywhere) return [];

  return elements
    .filter((other) => other !== element && !other.everywhere)
    .map((other) => ({
      other,
      shared: other.shipped.filter((key) => element.shipped.includes(key)).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ other }) => other);
}
