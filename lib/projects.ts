/**
 * ACID / RESEARCH — project registry.
 *
 * Single source of truth for the Selected Work and Experiments sections.
 * Never invent a repository URL or a live demo: `href`/`github`/`demo` are
 * optional, and the UI only renders a link when one is present.
 */

export type Accent = "acid" | "signal" | "violet" | "blue";

export interface Project {
  id: string;
  number: string;
  title: string;
  codename?: string;
  category: string;
  accent: Accent;
  status: "Active" | "Ongoing" | "Shipped" | "Research" | "Experimental";
  timeframe: string;
  summary: string;
  focus: string[];
  stack: string[];
  caseStudy?: string;
  github?: string;
  demo?: string;
  archive?: string;
  size: "feature" | "wide" | "standard" | "tall";
}

export const accentVar: Record<Accent, string> = {
  acid: "var(--acid)",
  signal: "var(--signal)",
  violet: "var(--violet)",
  blue: "var(--blue)",
};

export const projects: Project[] = [
  {
    id: "atlas",
    number: "01",
    title: "ATLAS",
    codename: "Distributed Infrastructure Engine",
    category: "Distributed Systems",
    accent: "blue",
    status: "Ongoing",
    timeframe: "Ongoing engineering project",
    summary:
      "An infrastructure intelligence engine built from first principles: graph discovery, scheduling, Raft consensus, chaos injection and incident correlation over an in-memory event bus.",
    focus: [
      "Raft consensus",
      "Replicated key-value store",
      "Consistent hashing",
      "Fault tolerance",
      "Chaos testing",
    ],
    stack: [
      "Go",
      "Raft",
      "Consistent Hashing",
      "Prometheus",
      "Event Bus",
      "Next.js",
      "Docker",
    ],
    caseStudy: "/case-studies/atlas",
    github: "https://github.com/mfalme0/atlas",
    size: "feature",
  },
  {
    id: "nexus",
    number: "02",
    title: "NEXUS",
    codename: "Autonomous Homelab SRE",
    category: "AI & Operations",
    accent: "violet",
    status: "Ongoing",
    timeframe: "Ongoing engineering project",
    summary:
      "An evidence-first AI SRE. It observes real infrastructure, collects evidence with typed tools, tests hypotheses and only explains a root cause when it can prove one.",
    focus: [
      "FastAPI",
      "LangGraph agents",
      "AI-assisted operations",
      "Infrastructure automation",
      "Local AI experimentation",
    ],
    stack: [
      "Python",
      "FastAPI",
      "LangGraph",
      "PostgreSQL 16",
      "Redis 7",
      "Docker",
      "structlog",
    ],
    caseStudy: "/case-studies/nexus",
    github: "https://github.com/mfalme0/nexus",
    size: "tall",
  },
  {
    id: "enterprise",
    number: "03",
    title: "ENTERPRISE SYSTEMS",
    codename: "Business Infrastructure",
    category: "Professional Work",
    accent: "acid",
    status: "Shipped",
    timeframe: "2024 – 2026",
    summary:
      "Production software for real institutional operations: student records, attendance, finance and communication as connected modules over shared data — plus the integrations and workflow automation around them.",
    focus: [
      "ERP delivery",
      "Business Central & Odoo integrations",
      "Workflow automation",
      "System architecture",
      "Operational reporting",
    ],
    stack: [
      "C# / .NET",
      "TypeScript",
      "PostgreSQL",
      "MySQL",
      "Azure",
      "Docker",
      "Kubernetes",
    ],
    caseStudy: "/case-studies/school-erp",
    archive: "/work",
    size: "wide",
  },
  {
    id: "homelab",
    number: "04",
    title: "HOMELAB INFRASTRUCTURE",
    codename: "Self-Hosted Operations",
    category: "Personal Infrastructure",
    accent: "blue",
    status: "Active",
    timeframe: "Ongoing",
    summary:
      "A working laboratory for everything that has to run for real: compute, storage, networking, identity, monitoring and recovery — operated from a single primary node and documented honestly.",
    focus: [
      "Debian & TrueNAS",
      "Docker & Portainer",
      "Tailscale & NetBird",
      "Monitoring",
      "Networking",
      "Hardware experimentation",
    ],
    stack: [
      "Debian 13",
      "TrueNAS",
      "Docker",
      "Portainer",
      "CasaOS",
      "Tailscale",
      "NetBird",
      "Prometheus",
      "Grafana",
    ],
    archive: "/homelab",
    size: "standard",
  },
];

export interface Experiment {
  id: string;
  title: string;
  category: "AI" | "HARDWARE" | "GAMING" | "PROTOTYPES";
  accent: Accent;
  summary: string;
  stack: string[];
  status: string;
  href?: string;
  github?: string;
  index: string;
}

export const experiments: Experiment[] = [
  {
    id: "nexus-local",
    index: "E.01",
    title: "Local models, real operations",
    category: "AI",
    accent: "violet",
    summary:
      "Running local LLMs against a live homelab, then measuring whether an agent's recommendations actually survive contact with the system.",
    stack: ["Ollama", "LangGraph", "FastAPI", "Local inference"],
    status: "Ongoing",
    href: "/case-studies/nexus",
  },
  {
    id: "cs2rgb",
    index: "E.02",
    title: "CS2RGB",
    category: "GAMING",
    accent: "signal",
    summary:
      "Counter-Strike game state read through the Game State Integration API, translated into OpenRGB lighting across the desk. Software meeting hardware in real time.",
    stack: ["TypeScript", "GSI", "OpenRGB", "Observability"],
    status: "Ongoing",
    href: "/case-studies/cs2rgb",
    github: "https://github.com/mfalme0/CS2RGB",
  },
  {
    id: "workstation",
    index: "E.03",
    title: "Workstation engineering",
    category: "HARDWARE",
    accent: "signal",
    summary:
      "PC builds, upgrades, thermal behaviour, firmware and the unglamorous work of making a machine reliable under sustained load.",
    stack: ["Hardware", "Firmware", "Thermals", "Performance"],
    status: "Continuous",
    href: "/setup",
  },
  {
    id: "neo-learn",
    index: "E.04",
    title: "Neo Learn",
    category: "PROTOTYPES",
    accent: "blue",
    summary:
      "An experimental transport layer that treats SMS as the network. Offline-first sync, idempotency and multi-tenancy designed for unreliable connectivity.",
    stack: ["TypeScript", "SMS transport", "Offline sync", "Idempotency"],
    status: "Active design",
    href: "/case-studies/neo-learn",
  },
  {
    id: "resu-clean",
    index: "E.05",
    title: "resu-clean",
    category: "AI",
    accent: "violet",
    summary:
      "A self-hosted résumé toolkit with a fabrication guard: it will not add a claim the source material cannot support.",
    stack: ["Python", "LLM tooling", "Self-hosted", "ATS"],
    status: "Ongoing",
    href: "/case-studies/resu-clean",
    github: "https://github.com/mfalme0/resu-clean",
  },
  {
    id: "lan-ops",
    index: "E.06",
    title: "LAN & esports operations",
    category: "GAMING",
    accent: "signal",
    summary:
      "Networking, event systems and the operational reality of keeping a room full of players connected. Gaming infrastructure is infrastructure.",
    stack: ["Networking", "VLANs", "Event systems", "Tournament ops"],
    status: "Event-based",
    href: "/LAN",
  },
];
