/**
 * Single source of truth for résumé-derived content.
 *
 * Everything that describes Joseph's experience, skills, projects and education
 * lives here. Pages and the downloadable PDF both read from this file so the
 * website and the PDF cannot drift apart.
 */

export interface ResumeLink {
  readonly label: string;
  readonly href: string;
}

export interface ResumeMetric {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly note?: string;
}

export interface ResumeSkillGroup {
  readonly id: string;
  readonly title: string;
  readonly items: readonly string[];
}

export interface ResumeRoleSection {
  readonly heading: string;
  readonly points: readonly string[];
}

export interface ResumeRole {
  readonly id: string;
  readonly title: string;
  readonly organisation: string;
  readonly location?: string;
  readonly period: string;
  readonly sections: readonly ResumeRoleSection[];
}

export interface ResumeProject {
  readonly slug: string;
  readonly title: string;
  readonly stack: readonly string[];
  readonly points: readonly string[];
  readonly href?: string;
}

export interface ResumeProjectGroup {
  readonly id: string;
  readonly title: string;
  readonly intro?: string;
  readonly projects: readonly ResumeProject[];
}

export interface ResumeNoteGroup {
  readonly id: string;
  readonly title: string;
  readonly points: readonly string[];
}

export interface ResumeEducation {
  readonly degree: string;
  readonly institution: string;
  readonly period: string;
  readonly details: readonly string[];
}

export interface ResumeData {
  readonly identity: {
    readonly name: string;
    readonly wordmark: string;
    readonly title: string;
    readonly intro: string;
    readonly location: string;
    readonly email: string;
    readonly phone: string;
    readonly careerStart: string;
    readonly pdfPath: string;
    readonly links: readonly ResumeLink[];
  };
  readonly summary: string;
  readonly highlights: readonly ResumeMetric[];
  readonly skills: readonly ResumeSkillGroup[];
  readonly experience: readonly ResumeRole[];
  readonly projectGroups: readonly ResumeProjectGroup[];
  readonly security: ResumeNoteGroup;
  readonly personalProjects: readonly ResumeNoteGroup[];
  readonly education: ResumeEducation;
  readonly professionalDevelopment: string;
}

export const resume: ResumeData = {
  identity: {
    name: "Joseph Gitau Chege",
    wordmark: "Mfalme·0",
    title: "Senior Engineer & Technology Leader",
    intro:
      "Senior engineer and technology leader in Nairobi, working across backend and distributed systems, AI and geospatial ML, and cloud, DevOps and security.",
    location: "Nairobi, Kenya",
    email: "joseph.gitau.c@gmail.com",
    phone: "+254 799 148 737",
    careerStart: "2021",
    pdfPath: "/Joseph_Chege.pdf",
    links: [
      { label: "Website", href: "https://gitau.vercel.app" },
      { label: "GitHub", href: "https://github.com/mfalme0" },
      {
        label: "LinkedIn",
        href: "https://linkedin.com/in/joseph-g-471678208",
      },
      { label: "Lab", href: "https://mfalme.runs-on.dev" },
    ],
  },

  summary:
    "Backend-focused full stack engineer and technology leader with 5+ years of experience building and running production systems in C#, Java, Go, Rust, Python and Node.js. Led four engineering teams (software engineering, AI, robotics and educational technology, approximately 16 people) and owned architecture, delivery and production operations end to end, including infrastructure supporting about 800 concurrent users at roughly 99.9% uptime. Strong in event-driven microservices, transactional reliability patterns (outbox, idempotency, retries with backoff), Azure, Docker, Kubernetes, CI/CD, observability (Prometheus, Grafana) and queue-based high-availability architectures. Built real-time notification, messaging, and password and biometric authentication capabilities for an institutional user base. Also builds satellite-based Earth-observation AI systems (crop mapping, geospatial foundation models, SAR flood detection) designed for tight compute, memory and connectivity limits, and maintains an independent security engineering lab. Measurable results include a 20% reduction in Azure spend, 50% reduction in system downtime, 45% fewer deployment and operational errors, 90% fewer ISP-related incidents, 30% lower latency and more than 15 staff hours saved weekly. Works daily with AI coding tools, including Claude Code, inside a Git workflow with human approval gates.",

  highlights: [
    {
      id: "users",
      label: "Concurrent users supported",
      value: "~800",
      note: "at roughly 99.9% uptime",
    },
    {
      id: "uptime",
      label: "Uptime delivered",
      value: "99.9%",
      note: "with proactive monitoring and incident response",
    },
    {
      id: "teams",
      label: "Engineering teams led",
      value: "4",
      note: "approximately 16 people",
    },
    {
      id: "azure",
      label: "Azure spend reduction",
      value: "−20%",
    },
    {
      id: "downtime",
      label: "System downtime reduction",
      value: "−50%",
    },
    {
      id: "errors",
      label: "Deployment and operational errors",
      value: "−45%",
    },
    {
      id: "isp",
      label: "ISP-related incidents",
      value: "−90%",
    },
    {
      id: "latency",
      label: "Latency reduction",
      value: "−30%",
    },
    {
      id: "hours",
      label: "Staff hours saved weekly",
      value: "15+",
    },
  ],

  skills: [
    {
      id: "languages",
      title: "Languages",
      items: [
        "C#",
        "Java",
        "Go",
        "Rust",
        "TypeScript",
        "JavaScript",
        "Python",
        "C++",
        "PHP",
        "Bash",
        "Kotlin",
        "AL (Dynamics 365 Business Central)",
      ],
    },
    {
      id: "backend",
      title: "Backend and frameworks",
      items: [
        "C# .NET (.NET 8)",
        "Spring Boot",
        "Node.js",
        "Express",
        "NestJS",
        "FastAPI",
        "REST APIs",
        "Microservices architecture",
        "Event-driven systems",
        "Queue-based architectures",
        "Scalable high-availability service design",
      ],
    },
    {
      id: "data",
      title: "Data and messaging",
      items: [
        "PostgreSQL",
        "MySQL",
        "MongoDB",
        "Firebase",
        "Redis",
        "SQLite",
        "RabbitMQ",
        "Asynchronous messaging",
        "Transactional outbox pattern",
        "Idempotent processing",
        "Retries with backoff",
        "Dead-letter handling",
        "Schema design",
        "Query optimisation",
      ],
    },
    {
      id: "cloud",
      title: "Cloud and DevOps",
      items: [
        "Azure (primary)",
        "GCP (upskilling)",
        "Docker",
        "Docker Compose",
        "Kubernetes",
        "Proxmox",
        "GitHub Actions",
        "Gitea",
        "CI/CD",
        "Continuous delivery",
        "Infrastructure automation",
        "Automated testing",
        "Prometheus",
        "Grafana",
        "Observability and monitoring",
        "Portainer",
        "Tailscale",
        "NetBird",
        "Linux (Ubuntu, Debian)",
        "TrueNAS",
        "Bash automation",
      ],
    },
    {
      id: "ml",
      title: "Machine learning and geospatial",
      items: [
        "PyTorch",
        "TensorFlow",
        "Hugging Face",
        "Satellite imagery (multispectral and SAR)",
        "Transfer learning",
        "Geospatial foundation models",
        "Training under memory and compute limits (4GB GPU)",
        "Local model inference",
        "Custom distilled LLMs",
      ],
    },
    {
      id: "agents",
      title: "AI-assisted development and agents",
      items: [
        "Claude Code",
        "OpenCode",
        "Codex",
        "LLM APIs",
        "LangGraph",
        "Prompt engineering",
        "Agent systems with tiered permissions and human approval gates",
      ],
    },
    {
      id: "frontend",
      title: "Frontend and mobile",
      items: [
        "React",
        "Next.js",
        "Angular",
        "Flutter",
        "Kotlin",
        "React Native",
        "Electron",
      ],
    },
    {
      id: "enterprise",
      title: "Enterprise systems",
      items: [
        "Microsoft Dynamics 365 Business Central (AL extensions, reports, API integrations)",
        "Odoo 16",
        "Power Automate",
        "Power BI",
      ],
    },
    {
      id: "security",
      title: "Security",
      items: [
        "Wazuh and SIEM",
        "Vulnerability assessment",
        "Controlled penetration testing",
        "Kali Linux",
        "Burp Suite",
        "Metasploit",
        "Wireshark",
        "Firewall configuration",
        "Active Directory security",
        "Identity and access management",
        "Security policy and incident response",
      ],
    },
    {
      id: "networking",
      title: "Networking and hardware",
      items: [
        "LAN/WAN",
        "VLAN",
        "Structured cabling",
        "Patch panels",
        "Switch configuration",
        "Server hardware",
        "Asset tracking",
        "Arduino",
        "USB and serial device integration",
        "OpenRGB SDK",
        "GPU firmware/BIOS internals",
        "Unity",
      ],
    },
    {
      id: "reliability",
      title: "Reliability and operations",
      items: [
        "Incident triage and escalation",
        "Post-incident reviews and root-cause analysis",
        "99.9% uptime delivery",
        "Monitoring and health checks",
        "Enterprise SLAs",
        "SOPs and documentation",
      ],
    },
    {
      id: "leadership",
      title: "Leadership",
      items: [
        "Technical direction of multi-discipline teams",
        "Architecture decisions",
        "Recruitment and mentoring",
        "Cross-functional stakeholder management",
        "Partner-facing delivery",
        "Technology risk and governance",
      ],
    },
  ],

  experience: [
    {
      id: "steadfast",
      title: "Engineering Team Lead and Head of IT",
      organisation: "Steadfast Academy, Nairobi",
      period: "Apr 2025 – Sep 2026",
      sections: [
        {
          heading: "Leadership and organisational development",
          points: [
            "Led four multidisciplinary engineering teams (software engineering, AI, robotics, educational technology; approximately 16 people), owning architecture decisions through to production operations.",
            "Set technical direction, delivery priorities and engineering practices across teams, aligning development with institutional requirements.",
            "Recruited frontend developers and robotics engineering talent to add capacity, distribute workloads and hold delivery schedules.",
            "Worked with academic and administrative leadership to turn operational challenges into technology initiatives and practical implementation plans.",
            "Served as the primary technical point of contact between engineering and institutional stakeholders; coordinated requirements across technical and non-technical departments.",
            "Introduced CI/CD workflows (GitHub Actions) and containerised deployments with Docker, improving consistency across development and delivery.",
          ],
        },
        {
          heading: "Platform and backend engineering",
          points: [
            "Designed and built a greenfield school ERP covering CRM, student records, finance, attendance and communication workflows, with password and on-device biometric authentication, real-time messaging and Redis.",
            "Built notification delivery inside the ERP: real-time push, in-app alerts and multi-channel messaging across mobile and web, including event triggers, delivery confirmation and channel fallback logic.",
            "Implemented authentication flows (password login and biometric verification) securing sensitive institutional data, covering identity, session management and account security concerns.",
            "Built a real-time chat and messaging subsystem handling delivery, presence and read receipts, with attention to reliability under variable network conditions.",
            "Pioneer engineer on the parents' mobile app connected to the ERP; built the internal Flutter admin app and a biometric attendance system.",
            "Integrated Microsoft Dynamics 365 Business Central with the in-house ERP through API integrations, AL extensions and reports, with Power Automate and Power BI.",
            "Built custom Odoo 16 modules for uniform and inventory billing in one month to keep school administration running after the previous system failed.",
            "Piloted custom distilled LLMs restructured for student learning, with adaptive behaviour such as using the student's own analogies, with one class.",
            "Wrote Bash automation scripts and CI/CD pipelines that reduced deployment errors by 45% and reclaimed 15+ hours per week.",
          ],
        },
        {
          heading: "Infrastructure, reliability and operations",
          points: [
            "Oversaw cloud and on-premises infrastructure supporting about 800 concurrent users at roughly 99.9% uptime, through proactive monitoring, scheduled maintenance and fully documented incident response with root-cause analysis and follow-up action tracking.",
            "Reduced system downtime by 50% through infrastructure improvements and operational reliability initiatives.",
            "Deployed and maintained containerised services on Docker and Kubernetes, improving uptime and reducing latency by 30%.",
            "Optimised Microsoft Azure infrastructure, cutting cloud spend by 20%.",
            "Improved network reliability and ISP coordination, reducing ISP-related incidents by 90%.",
            "Evaluated capacity for about 800 concurrent users and specified supporting infrastructure, including a high-availability TrueNAS storage architecture of more than 10 TB with redundancy and failover patterns.",
            "Specced, built and maintained the academy's on-premises server and network infrastructure from the ground up, including structured cabling, switch configuration and asset tracking.",
            "Administered Ubuntu Server and Debian environments: service configuration, log analysis and OS-level troubleshooting across production systems.",
            "Owned systems procurement, maintenance and upgrades for the institution.",
          ],
        },
        {
          heading: "Cybersecurity, risk and governance",
          points: [
            "Conducted an organisational security assessment identifying vulnerabilities and control weaknesses, with 36% of findings classified as high-risk.",
            "Developed proposed information security policies covering access control, acceptable use and incident response.",
            "Presented findings, remediation recommendations and proposed governance measures to management.",
            "Improved security awareness, access management and operational controls across infrastructure and systems operations.",
          ],
        },
      ],
    },
    {
      id: "gituamba",
      title: "Software Consultant (Solo Developer)",
      organisation: "Gituamba Girls Secondary School, Nairobi",
      period: "Jan 2024 – Mar 2025",
      sections: [
        {
          heading: "Delivery",
          points: [
            "Sole developer and technical lead; owned the full software lifecycle from requirements to deployment and support.",
            "Designed and built a full-stack school management system (C#, Python) covering student records, finance, attendance and academic reporting.",
            "Developed RESTful APIs and database schemas (PostgreSQL/MySQL) serving daily school operations.",
            "Built Dynamics 365 Business Central integrations, reports and extensions in AL, plus Power BI and Power Automate workflows and API integrations.",
            "Wrote automation scripts that reduced manual administrative work by 4 hours per week.",
            "Managed deployment and maintenance on cloud and on-premises infrastructure; maintained network infrastructure, computer systems and the digital learning environment.",
          ],
        },
      ],
    },
    {
      id: "visionfund",
      title: "Software Engineering Intern",
      organisation: "VisionFund Kenya (microfinance)",
      period: "Oct 2023 – Dec 2023",
      sections: [
        {
          heading: "Backend and automation",
          points: [
            "Developed backend services in Java with Spring Boot for a microfinance environment.",
            "Built internal automation tools in C# and Node.js and refactored MySQL schemas, cutting query response times by 15% on critical financial reporting systems.",
            "Contributed to backend maintenance and debugging on live production financial systems, working with careful, low-risk, well-documented changes in a regulated, high-accountability environment.",
          ],
        },
      ],
    },
    {
      id: "freelance",
      title: "Software Developer (Freelance)",
      organisation: "Nairobi",
      period: "2021 – Jan 2024",
      sections: [
        {
          heading: "Client work",
          points: [
            "Delivered web and backend projects for independent clients, while studying, using Node.js, PHP, Python and modern JavaScript frameworks.",
          ],
        },
      ],
    },
  ],

  projectGroups: [
    {
      id: "engineering",
      title: "Selected engineering projects",
      projects: [
        {
          slug: "kifaru",
          title: "Kifaru – Transaction Reliability Platform (Mobile-Money Transfer Simulation)",
          stack: ["Rust", "Axum", "SQLx", "PostgreSQL", "Docker"],
          href: "https://github.com/mfalme0/kifaru",
          points: [
            "Built a correctness-first simulation of mobile-money transfer processing: atomic double-entry transfers in a single PostgreSQL transaction, with accounts locked in ascending ID order to prevent deadlocks.",
            "Enforced idempotency in the database with a unique client and key constraint, so retries replay the original result and never move money twice.",
            "Implemented a transactional outbox: events commit with the transfer, workers claim them with leased FOR UPDATE SKIP LOCKED, retry with exponential backoff, dead-letter poison events, and feed an idempotent consumer that dedupes on event ID (at-least-once delivery).",
            "Verified with 87 automated tests against a live PostgreSQL instance.",
          ],
        },
        {
          slug: "atlas",
          title: "ATLAS – Distributed Infrastructure Intelligence Engine",
          stack: ["Go", "TypeScript", "Next.js"],
          href: "https://github.com/mfalme0",
          points: [
            "Implemented core data structures, a graph engine and a custom Raft consensus layer.",
            "Added embedded LLM incident analysis for infrastructure events.",
          ],
        },
        {
          slug: "nexus",
          title: "NEXUS – Autonomous Infrastructure Operations Agent",
          stack: ["Python", "FastAPI", "LangGraph", "PostgreSQL", "Redis"],
          href: "https://github.com/mfalme0",
          points: [
            "Built typed, tiered tool permissions and an evidence-based safety model so every action is auditable and gated by human approval, including for disruptive actions.",
          ],
        },
        {
          slug: "neo-learn",
          title: "Neo Learn – Offline-Capable Learning Platform",
          stack: ["Go", "Next.js", "PostgreSQL", "Redis"],
          href: "https://github.com/mfalme0/neo-learn",
          points: [
            "Designed an append-only event log as the source of truth, with idempotent processing enforced by a unique event ID so duplicated submissions and message replays are never scored twice.",
            "Built an event-driven SMS pipeline using the outbox pattern: a drain worker with exponential backoff, retryable versus terminal failure handling and message chunking, behind a pluggable gateway interface. Inbound replies arrive through an authenticated webhook and become ordinary events. The web client keeps an offline queue for low-connectivity settings.",
            "Integration-tested against real PostgreSQL and Redis, with Docker Compose for local environments and GitHub Actions workflows.",
          ],
        },
        {
          slug: "resu-clean",
          title: "resu-clean – Self-Hosted Resume Toolkit",
          stack: ["C#", ".NET 8", "SQLite"],
          href: "https://github.com/mfalme0/resu-clean",
          points: [
            "Built a self-hosted resume toolkit with a REST API, parameterised ADO.NET over SQLite and a lightweight web UI, covered by 404 backend tests, 32 frontend tests and 67 live API smoke checks.",
            "Designed long-running work as asynchronous operations: the API returns 202 with an operation ID, jobs run under a bounded semaphore, and clients poll for status; measured at about 57 MB of memory when idle.",
            "Built a model-routing layer with ordered provider fallback per workflow, a deterministic result when no provider is available, and API keys encrypted at rest.",
            "Shipped self-contained builds for Windows, macOS and Linux, with a release script that refuses to package databases, environment files or key-shaped strings.",
          ],
        },
        {
          slug: "larp-agents",
          title: "AI-Native Engineering Workflow (larp-agents)",
          stack: ["Docker", "Gitea", "LLM APIs"],
          href: "https://github.com/mfalme0",
          points: [
            "Built a containerised agent system with a credential broker, audit logging and tiered permissions covering the full flow: propose, approve, branch, commit, push, pull request.",
          ],
        },
        {
          slug: "homelab",
          title: "Homelab – Kubernetes, Observability and Self-Hosted Infrastructure",
          stack: [
            "Kubernetes",
            "Docker",
            "RabbitMQ",
            "Prometheus",
            "Grafana",
            "Gitea",
            "Tailscale",
            "NetBird",
            "Proxmox",
            "Debian",
          ],
          points: [
            "Run a Kubernetes cluster on repurposed ThinkPad X230 laptops, hosting self-managed services including RabbitMQ.",
            "Built a continuous delivery pipeline linked to a self-hosted Gitea server that builds and deploys new versions of the Docker version of resu-clean.",
            "Deploy multi-service stacks with Docker Compose and Portainer, with private remote access through Tailscale and NetBird.",
            "Use Prometheus and Grafana for metrics and dashboards, alongside networked storage, backups and local model inference.",
          ],
        },
        {
          slug: "betterfarm",
          title: "BetterFarm – AgriTech Platform (Personal Project, 2024)",
          stack: ["Azure", "Cloud-native backend"],
          points: [
            "Lead architect for a cloud-native backend on Azure; integrated real-time data pipelines and deployed scalable backend services using high-availability design principles.",
          ],
        },
      ],
    },
    {
      id: "geospatial",
      title: "Geospatial AI projects",
      intro:
        "Satellite-based AI systems for food, water and climate security in Africa, all self-hosted. Some training ran on a 4GB consumer GPU (RTX 3050), so each system is designed around compute, memory and connectivity limits from the start.",
      projects: [
        {
          slug: "farmview",
          title: "FarmView – Satellite Crop Intelligence",
          stack: ["Deep learning", "Multispectral satellite imagery"],
          points: [
            "Built a system that uses multispectral imagery to identify agricultural land and classify land-cover and crop categories in African landscapes.",
            "Tests whether multispectral deep learning can recognise agricultural patterns in African conditions, to support agricultural monitoring and food-security planning.",
            "Deployed on my own server as a working service, with training and inference sized to available hardware.",
          ],
        },
        {
          slug: "afri-geo",
          title: "AFRI-GEO – Geospatial Foundation Models for African Environments",
          stack: ["Foundation models", "Transfer learning", "Limited-label settings"],
          points: [
            "Investigated whether foundation models pretrained on satellite imagery outperform conventional neural networks when adapted to African geographies, focusing on transfer learning, generalisation and reducing the labelled data needed.",
            "Addresses the cost of labelling satellite imagery in regions with limited ground observations.",
            "Trained and ran models within a 4GB GPU memory budget and deployed the result on a self-hosted server.",
          ],
        },
        {
          slug: "waba",
          title: "WABA – Satellite Flood Detection",
          stack: ["Synthetic Aperture Radar (SAR)", "Flood mapping"],
          points: [
            "Built a flood detection system on SAR imagery, which captures observations through cloud cover during the rainy seasons when flooding occurs.",
            "Designed for disaster-response and infrastructure-planning use: identifying flooded regions and potentially affected communities.",
            "Deployed on my own server alongside the other geospatial systems.",
          ],
        },
      ],
    },
  ],

  security: {
    id: "security",
    title: "Independent security engineering",
    points: [
      "Build and maintain security testing environments covering Linux hardening, firewall configuration, Active Directory security and identity and access management.",
      "Experiment with SIEM architecture, centralised logging and security event monitoring using Wazuh.",
      "Conduct vulnerability assessments and controlled penetration-testing exercises using Kali Linux, Burp Suite and Metasploit.",
      "Analyse network traffic and investigate connectivity and security issues using Wireshark.",
      "Explore cloud security, infrastructure protection and security monitoring approaches applicable to enterprise environments.",
    ],
  },

  personalProjects: [
    {
      id: "media",
      title: "Media and entertainment platforms",
      points: [
        "Jellyfin Music Streaming Player (Next.js): full-featured web client for self-hosted music libraries, with real-time playback queueing and a modern streaming-app UX on top of the open-source Jellyfin API.",
        "Jellyfin 'Yearly Wrapped' Stats App: Spotify-Wrapped-style analytics app that aggregates and visualises a year of listening history from self-hosted media data.",
        "Electron Desktop Jellyfin Client: packaged the web media player into a cross-platform native desktop app with system tray, media-key and OS-level integration.",
      ],
    },
    {
      id: "hardware",
      title: "Hardware, RGB and embedded systems",
      points: [
        "Game-Telemetry LED Lighting Bridges (Forza, Delta Force): custom software bridges that translate live in-game telemetry into OpenRGB-controlled lighting, mapping software state to physical hardware feedback in real time.",
        "OpenRGB to SignalRGB Interoperability Bridge (Python): protocol-translation layer connecting two otherwise incompatible RGB device ecosystems for cross-vendor lighting control.",
        "Sound-Reactive LED Companion App: mobile app that analyses live audio input and drives synchronised LED effects on connected hardware in real time.",
      ],
    },
    {
      id: "mobile",
      title: "Mobile applications",
      points: [
        "React Native IEM Equalizer: mobile audio equalizer with automatic USB-C DAC detection, applying real-time signal processing to external audio hardware.",
        "Farming Companion App: mobile app with map-based field mapping for tracking agricultural plots, activities and yields.",
        "Personal Finance Tracker: mobile budgeting and expense-tracking app with category-based spending insights.",
      ],
    },
    {
      id: "game-dev",
      title: "Game development",
      points: [
        "Unity FPS Game: first-person shooter prototype in Unity/C#, covering gameplay mechanics, physics, level design and player systems.",
      ],
    },
    {
      id: "iot",
      title: "Home automation and IoT",
      points: [
        "Home Automation Monorepo (14+ sub-projects): architected and maintain a multi-project repository spanning Arduino-based fan controllers, IoT lighting bridges and automation bots, with consistent tooling and structure across a diverse hardware and software portfolio.",
      ],
    },
    {
      id: "surveillance",
      title: "Security, surveillance and data visualisation",
      points: [
        "Hikvision Device Bridge and Access Log Monitor: integration bridge for Hikvision surveillance hardware alongside a real-time access-control log monitoring tool.",
        "3D Family Tree Visualisation: interactive 3D genealogy tool for exploring multi-generational family relationships.",
      ],
    },
    {
      id: "research",
      title: "Research and experimental",
      points: [
        "Drosophila Brain in Minecraft (local build): fruit fly brain model built from the FlyWire connectome (neurons and synaptic connections) and integrated into Minecraft.",
      ],
    },
  ],

  education: {
    degree: "B.Sc. Computer Science (Major: Software Engineering)",
    institution: "Umma University, Nairobi",
    period: "2021 – 2024",
    details: [
      "Key modules: Data Structures and Algorithms, Database Management Systems, Network Security, Operating Systems, Computer Architecture.",
    ],
  },

  professionalDevelopment:
    "Independent technical development in AI engineering, distributed systems, infrastructure automation, cloud security and enterprise cybersecurity.",
};
