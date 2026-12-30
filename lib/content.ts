export const profile = {
  name: "Daksh Shah",
  tagline:
    "Computer science at Penn State. I build systems where you can check the machine's work.",
  email: "dakshshah1405@gmail.com",
  github: "https://github.com/dakshshah1405-ux",
  linkedin: "https://www.linkedin.com/in/dakshshahh/",
  location: "Exton, Pennsylvania",
};

export const overview = [
  "I'm a computer science student at Penn State, finishing a four-year degree in three and minoring in math along the way.",
  "Most of what I build comes back to one question: how do you check the machine's work? Shore cross-checks a language model against a deterministic parser and discards any value whose source quote doesn't survive verification. Beaver Payments hands its agents read-only tools and won't let them approve, pay, or delete anything, because the person signing off should be a person.",
  "That interest isn't abstract. I'm the treasurer of a 400-member student organization, which means I'm the one reconciling allocations and chasing reimbursement receipts at 1 a.m. Beaver Payments exists because I got tired of doing it by hand, and the club still runs its books on it.",
  "I'm looking for a software engineering internship for summer 2027.",
];

export const experience = [
  {
    role: "Software Engineer Intern",
    org: "PEAK Aerospace",
    where: "Exton, PA",
    when: "May 2026 – Sept. 2026",
    points: [
      "Deployed a computer-vision pipeline as a containerized FastAPI service on AWS with p50/p99 latency tracking, behind a CI/CD pipeline running tests and image builds on every commit.",
      "Built a Python service fusing camera and IMU streams through an Extended Kalman Filter, sustaining 30 Hz real-time processing with clean seams between capture, processing, and estimation.",
      "Designed an evaluation harness over synthetic and real datasets that quantified 2.4 cm position error and surfaced regressions across pipeline changes.",
    ],
  },
  {
    role: "Undergraduate Research Assistant",
    org: "Human-Centered AI Lab, Penn State",
    where: "University Park, PA",
    when: "Apr. 2026 – Present",
    points: [
      "Build and train neural network models in Python for a decision-making study under Dr. Farnaz Tehranchi, and own the data collection and processing backend behind the experiments.",
      "Translate research designs into working, debuggable experimental code and reproducible analysis workflows.",
    ],
  },
  {
    role: "Treasurer & Lead Web Developer",
    org: "South Asian Student Association",
    where: "University Park, PA",
    when: "Feb. 2026 – Present",
    site: { label: "psusasa.com", href: "https://psusasa.com" },
    points: [
      "Lead web development for psusasa.com on a three-person team: a Next.js and TypeScript platform covering membership signup, Stripe-backed ticketing, and QR-code event check-in for 400+ members.",
      "Built the CMS layer and the membership form's validation flow so non-technical exec members publish live content without a deploy, with tests gated in CI.",
      "Manage UPAC allocations and dues for the organization, owning budgeting, reconciliation, and vendor contracts for events drawing 1,400+ attendees.",
    ],
  },
];

export const projects = [
  {
    name: "Shore",
    blurb: "Beach-safety data from documents no software could read",
    when: "Sept. 2026",
    award: "1st Place, Xtract Track — SteelHacks XIII",
    stack: [
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "next" },
      { name: "React", icon: "react" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "NVIDIA Nemotron", icon: "nvidia" },
      { name: "Vercel", icon: "vercel" },
      { name: "MapLibre GL" },
    ],
    accent: "#4D94FF",
    links: [
      { label: "Live site", href: "https://shore-teal.vercel.app" },
      { label: "GitHub", href: "https://github.com/dakshshah1405-ux/Shore" },
    ],
    points: [
      "A public map of rip-current risk, surf height, and storm warnings across 73 U.S. coastal zones, built from National Weather Service bulletins published as unstructured fixed-width text across 12 regional offices.",
      "A deterministic parser and a language model read every bulletin independently. The parser wins ties, and no value publishes unless its verbatim source quote is present in the original. That disagreement check caught a real parser defect and recovered four silently dropped values.",
      "A scheduled pipeline ingests three government APIs every 15 minutes with content-hash deduplication for idempotent re-runs, normalizing into a single schema of 1,482 records behind a REST API, with 42 automated tests and zero-touch deploys.",
    ],
  },
  {
    name: "Beaver Payments",
    blurb: "Multi-agent budgeting where a person approves every decision",
    when: "Oct. 2026 – Present",
    award: null,
    stack: [
      { name: "Python", icon: "python" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Claude API", icon: "claude" },
      { name: "LangGraph", icon: "langgraph" },
      { name: "React", icon: "react" },
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Docker", icon: "docker" },
    ],
    accent: "#4D94FF",
    links: [
      { label: "GitHub", href: "https://github.com/dakshshah1405-ux/BeaverPayments" },
    ],
    points: [
      "Five agents on a LangGraph orchestrator draft budgets, read receipts, and flag funding-rule violations for a student organization's finances. Each holds only read-only tools scoped by role in code, cannot approve, pay, or delete, and writes every suggestion and human decision to an append-only log.",
      "I hand-wrote the tool-calling loop instead of adopting a framework abstraction, so every call is logged and bounded: capped turns with tools disabled on the last, prompt caching across turns, token accounting per task, and PII scrubbed before any model call.",
      "Measured over 30 labeled cases at 96.9% violation recall, zero false flags, a 100% citation rate to a stored handbook section, and 6.9 s p90, with a deterministic rule engine that takes over when the API is unavailable.",
      "Built for CMPSC 320 and then extended past the class into the organization's actual bookkeeping: event tags, vendor bills, payment tracking, and a ledger that exports CSV.",
    ],
  },
];

export const alsoBuilt = [
  {
    name: "Distributed Message Broker",
    accent: "#4D94FF",
    stack: "Go, gRPC, Protocol Buffers",
    note: "Append-only log-structured broker with topic partitioning, consumer groups, and leader-follower replication with automatic failover. 120K messages/sec at sub-3 ms p99 in load tests.",
  },
  {
    name: "HNSW Vector Search Engine",
    accent: "#7DB8FF",
    stack: "C++, Python, NumPy",
    note: "Hierarchical navigable small-world approximate nearest-neighbor search written from scratch over 1M 768-dimensional vectors. 0.97 recall@10 at 12K queries/sec, benchmarked against FAISS.",
  },
  {
    name: "Real-Time Collaborative Canvas",
    accent: "#7DD3FC",
    stack: "TypeScript, WebSocket, CRDT",
    note: "Multiplayer canvas editor with conflict-free sync, offline editing, and automatic merge on reconnect. 60 fps with 5,000+ on-screen objects.",
  },
  {
    name: "LoFTR Localization",
    accent: "#2F7BE8",
    stack: "Python, PyTorch, CUDA",
    note: "GPS-denied localization using detector-free transformer matching, producing 14× more correspondences than a CPU-only ORB baseline on wide-baseline pairs.",
  },
];

export type Tech = { name: string; icon?: string };

export const skills: { label: string; accent: string; items: Tech[] }[] = [
  {
    label: "Languages",
    accent: "#4D94FF",
    items: [
      { name: "Python", icon: "python" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Go", icon: "go" },
      { name: "C++", icon: "cpp" },
      { name: "C", icon: "c" },
      { name: "Java" },
      { name: "SQL" },
    ],
  },
  {
    label: "Backend",
    accent: "#4D94FF",
    items: [
      { name: "FastAPI", icon: "fastapi" },
      { name: "Django", icon: "django" },
      { name: "Flask", icon: "flask" },
      { name: "Node.js", icon: "node" },
      { name: "Next.js", icon: "next" },
      { name: "JWT", icon: "jwt" },
      { name: "REST" },
      { name: "gRPC" },
      { name: "Protocol Buffers" },
    ],
  },
  {
    label: "Frontend",
    accent: "#4D94FF",
    items: [
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Vite", icon: "vite" },
    ],
  },
  {
    label: "Data",
    accent: "#7DB8FF",
    items: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "Kafka", icon: "kafka" },
      { name: "Neon" },
      { name: "Schema design" },
      { name: "Migrations" },
      { name: "ETL pipelines" },
    ],
  },
  {
    label: "AI & ML",
    accent: "#2F7BE8",
    items: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "NumPy", icon: "numpy" },
      { name: "pandas", icon: "pandas" },
      { name: "OpenCV", icon: "opencv" },
      { name: "CUDA", icon: "nvidia" },
      { name: "Claude API", icon: "claude" },
      { name: "LangGraph", icon: "langgraph" },
      { name: "RAG" },
      { name: "Vector search" },
    ],
  },
  {
    label: "Infrastructure",
    accent: "#7DD3FC",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "k8s" },
      { name: "GitHub Actions", icon: "ghactions" },
      { name: "Vercel", icon: "vercel" },
      { name: "Linux", icon: "linux" },
      { name: "Git", icon: "git" },
      { name: "AWS" },
      { name: "CI/CD" },
    ],
  },
  {
    label: "Testing",
    accent: "#7DD3FC",
    items: [
      { name: "pytest", icon: "pytest" },
      { name: "Vitest", icon: "vitest" },
      { name: "Playwright" },
      { name: "React Testing Library" },
    ],
  },
];

export const education = {
  school: "Pennsylvania State University",
  degree: "B.S. Computer Science, Minor in Mathematics",
  when: "Aug. 2025 – May 2028",
  where: "University Park, PA",
  details: [
    "GPA 3.6 / 4.0",
    "1st Place, Xtract Track — SteelHacks XIII, University of Pittsburgh (Sept. 2026)",
    "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Discrete Mathematics, Software Engineering, Multivariable Calculus",
    "Nittany AI, Nittany Data Labs, South Asian Student Association, AWS Cloud Club",
  ],
};
