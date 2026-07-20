// Central content source for the PCDigitalSolutions.me home page.
// Edit copy here; sections read from these structures.

export const profile = {
  name: "Aldo Chernes-Pineda",
  role: "Cybersecurity Engineer • AI Builder • Founder of PC Digital Solutions",
  signature:
    "I create digital guardians that protect people, empower businesses, and push cybersecurity forward.",
  location: "Cliffside Park, NJ · USA",
  email: "aacp@pcdigitalsolutions.tech",
  emailAlt: "aldochpin92@gmail.com",
  phone: "(551) 379-6524",
  phoneHref: "tel:+15513796524",
  linkedin: "https://www.linkedin.com/in/aldochernes-pineda",
  github: "https://github.com/PC-DigitalSolutions",
  resumeHref: "/resume.pdf",
};

// CyberShield AI — the flagship, and its first mission.
export const mission = {
  name: "El Guardián",
  eyebrow: "First Mission · FIFA World Cup 2026",
  identity: "The command center of CyberShield AI.",
  logo: "/brand/cybershield-ai-logo.jpg",
  description:
    "A community-trained cyber-defense brain for the 2026 FIFA World Cup. El Guardián classifies every incoming signal — a suspicious text, a sketchy link, a traffic spike — routes it to the right specialist agent, resolves conflicts between them, and returns a single Unified Threat Report mapped to MITRE ATT&CK.",
  tags: ["Multi-agent CNS", "Human-in-the-loop", "MITRE ATT&CK", "FastAPI · Next.js 16"],
  liveUrl: "https://cybershield.pcdigitalsolutions.tech",
  caseStudyUrl: "/work/el-guardian",
};

export type Agent = {
  name: string;
  gate: string;
  domain: string;
  blurb: string;
  icon: string;
  accent: "cyan" | "gold";
};

// The four specialist agents El Guardián dispatches to (CNS gates A–D).
export const agents: Agent[] = [
  {
    name: "Anti-Scammer Goalie",
    gate: "Gate A",
    domain: "Fraud & Social Engineering",
    blurb:
      "The keeper nothing gets past — ticket fraud, phishing, smishing, romance scams, fake offers, and credential theft.",
    icon: "shield",
    accent: "gold",
  },
  {
    name: "Sideline Referee",
    gate: "Gate B",
    domain: "Privacy & Compliance",
    blurb:
      "Calls the rulebook cold — GDPR, LGPD, Mexico's LFPDPPP, cross-border data transfers, and zero-trust enforcement.",
    icon: "document",
    accent: "cyan",
  },
  {
    name: "Red Card Sentinel",
    gate: "Gate C",
    domain: "Deepfakes & Disinformation",
    blurb:
      "Shows fake media the red card — deepfakes, synthetic broadcasts, and AI disinformation, verified by forensic provenance.",
    icon: "radar",
    accent: "gold",
  },
  {
    name: "Las Barras Bravas Triage",
    gate: "Gate D",
    domain: "Crowd-Scale Anomalies",
    blurb:
      "Keeps the rowdiest digital crowd in check — DDoS floods, bot swarms, and stadium telemetry surges, mitigated at the edge.",
    icon: "gauge",
    accent: "cyan",
  },
];

export const skills: { title: string; blurb: string; icon: string }[] = [
  { title: "Cybersecurity Engineering", blurb: "Threat modeling, IAM, zero-trust patterns.", icon: "shield" },
  { title: "AI Agent Systems", blurb: "Routing brains, multi-agent arbitration, HITL.", icon: "brain" },
  { title: "FastAPI Backends", blurb: "Python services, clean APIs, agent registries.", icon: "server" },
  { title: "Product Architecture", blurb: "From problem to shipped, cost-aware systems.", icon: "blocks" },
  { title: "Dashboard Interfaces", blurb: "Next.js / React command centers.", icon: "gauge" },
  { title: "Branding & Digital Identity", blurb: "Founder-level visual and product identity.", icon: "sparkle" },
  { title: "Cloud Deployment", blurb: "Vercel, Render, CI-ready delivery.", icon: "cloud" },
  { title: "Threat Detection Logic", blurb: "Two-stage pipelines, keyword-to-LLM triage.", icon: "radar" },
];

export type CaseStudy = {
  title: string;
  tag: string;
  blurb: string;
  href: string;
  status?: "live" | "case study";
};

export const caseStudies: CaseStudy[] = [
  {
    title: "CyberShield AI — El Guardián",
    tag: "Flagship · Multi-agent defense",
    blurb:
      "A live cyber-defense platform with a multi-agent conflict-resolution engine, a two-stage detection pipeline that keeps LLM cost near zero at scale, and a community feedback loop that turns users into the training set.",
    href: "/work/el-guardian",
    status: "live",
  },
  {
    title: "Resilient Enterprise Network",
    tag: "Network architecture & resilience",
    blurb:
      "Redesigned a multi-site enterprise network for a 50% growth plan — eliminating single points of failure with dual-firewall HA, SD-WAN, and sub-30-second failover for VoIP, video, and database traffic.",
    href: "/work/resilient-network-architecture",
    status: "case study",
  },
  {
    title: "Healthcare Data Platform",
    tag: "Database architecture & HIPAA",
    blurb:
      "Unified a research hospital's fragmented, siloed systems into a single HIPAA-aligned DBMS — full conceptual-to-physical schema, role-based access, PHI encryption, and end-to-end audit trails for clinical-trial data.",
    href: "/work/healthcare-data-platform",
    status: "case study",
  },
  {
    title: "Security Awareness Program",
    tag: "Security program & human risk",
    blurb:
      "Built a NIST 800-53-aligned security-awareness and human-risk program for a mid-size enterprise — ten policies, phishing simulations, insider-threat controls, and a communication plan that turns staff into a human firewall.",
    href: "/work/security-awareness-program",
    status: "case study",
  },
];

// ── Full case-study bodies (rendered at /work/[slug]) ─────────────────────
export type WorkProject = {
  slug: string;
  title: string;
  category: string;
  status: "live" | "case study";
  liveUrl?: string;
  summary: string;
  context: string;
  role: string;
  timeframe: string;
  stack: string[];
  challenge: string[];
  approach: { title: string; detail: string }[];
  outcomes: { metric: string; label: string }[];
  highlights: string[];
  note?: string;
};

export const work: WorkProject[] = [
  {
    slug: "el-guardian",
    title: "CyberShield AI — El Guardián",
    category: "Multi-Agent Cyber Defense",
    status: "live",
    liveUrl: "https://cybershield.pcdigitalsolutions.tech",
    summary:
      "A live, community-trained cyber-defense platform. El Guardián classifies every incoming signal, routes it to the right specialist agent, resolves conflicts between them, and returns a single Unified Threat Report mapped to MITRE ATT&CK.",
    context:
      "High-volume global events like the 2026 FIFA World Cup open an enormous attack surface: rapid-fire ticket fraud, phishing domains, romance scams, deepfake broadcasts, and crowd-scale traffic surges — most of it too brief and too localized for static detection tools to catch in time. I set out to build a defense brain that a non-technical public could feed, and a SOC analyst could trust.",
    role: "Founder · Full-stack architect & engineer",
    timeframe: "2025–2026 · Ongoing",
    stack: ["Python", "FastAPI", "Multi-agent orchestration", "Next.js 16", "React", "Tailwind CSS", "MITRE ATT&CK", "Vercel · Render"],
    challenge: [
      "Static threat detection misses short, context-specific fraud campaigns before financial and data loss occurs.",
      "A single monolithic model is expensive at feed scale and hard to reason about when signals conflict.",
      "Crowdsourced reports contain sensitive personal and financial data that must never be persisted raw.",
      "Analysts drown in unformatted log walls — alert fatigue slows mean-time-to-respond.",
    ],
    approach: [
      { title: "Decoupled the SOC into specialist agents", detail: "Four autonomous agents (fraud, privacy/compliance, deepfakes, crowd-scale anomalies) each own a detection gate, so logic stays isolated, explainable, and independently tunable." },
      { title: "Built a two-stage detection pipeline", detail: "A cheap keyword/heuristic first pass filters the firehose; the LLM is only invoked on demand, keeping model cost near zero at feed scale." },
      { title: "Added a conflict-resolution orchestrator", detail: "El Guardián arbitrates between agents when their verdicts disagree and composes a single Unified Threat Report mapped to MITRE ATT&CK." },
      { title: "Closed the loop with the community", detail: "Multilingual public submissions are PII-scrubbed on ingest, then feed public advisory streams — the users become the training set." },
    ],
    outcomes: [
      { metric: "4", label: "Specialist agents orchestrated" },
      { metric: "~$0", label: "LLM cost at feed scale" },
      { metric: "MITRE", label: "ATT&CK-mapped reports" },
      { metric: "Live", label: "Deployed on Vercel + Render" },
    ],
    highlights: [
      "Multi-agent arbitration engine with human-in-the-loop review.",
      "PII-scrubbing on ingest and least-privilege (RBAC) access boundaries.",
      "Responsive command-center dashboard with severity badges and one-click mitigations.",
      "CORS-hardened API validated under simulated traffic surges.",
    ],
  },
  {
    slug: "resilient-network-architecture",
    title: "Resilient Enterprise Network Architecture",
    category: "Network Architecture & Resilience",
    status: "case study",
    summary:
      "A network analysis and redesign for a multi-site enterprise planning aggressive growth — replacing single points of failure with a highly available, segmented, SD-WAN backbone engineered for real-time traffic.",
    context:
      "A multi-site energy company was preparing for a 50% increase in headcount and two new regional offices within two years. Its existing network carried a single point of failure at the primary office and across the inter-office WAN link, ran one site with no direct firewall protection, and had bandwidth bottlenecks that degraded VoIP, video conferencing, and SQL database access.",
    role: "Network consultant (engagement deliverable)",
    timeframe: "2025",
    stack: ["OSI model analysis", "SD-WAN", "High-availability firewalls", "Network segmentation", "QoS", "SIEM", "VoIP / Video / SQL"],
    challenge: [
      "Single points of failure at the primary office and on the inter-office WAN link.",
      "One regional site exposed with no direct firewall protection.",
      "Bandwidth bottlenecks degrading latency-sensitive VoIP and video traffic.",
      "No clear path to scale the architecture for a two-year growth plan.",
    ],
    approach: [
      { title: "Mapped the current state to the OSI model", detail: "Decomposed applications and hardware layer-by-layer to locate exactly where failures, security gaps, and bottlenecks originated." },
      { title: "Isolated every single point of failure", detail: "Modeled the blast radius of a WAN-link or device outage at each site to prioritize the highest-impact fixes first." },
      { title: "Designed an HA, segmented SD-WAN backbone", detail: "Dual high-availability firewalls at every office removed security SPOFs; an application-aware SD-WAN backbone delivered QoS for real-time traffic." },
      { title: "Instrumented for continuous defense", detail: "Added a SIEM tier for continuous threat detection and specified failover behavior with measurable recovery targets." },
    ],
    outcomes: [
      { metric: "<30s", label: "Near-instantaneous failover" },
      { metric: "0", label: "Security single points of failure" },
      { metric: "+50%", label: "Headcount growth supported" },
      { metric: "QoS", label: "Guaranteed for VoIP & video" },
    ],
    highlights: [
      "Dual-firewall high-availability design at every site.",
      "Application-aware SD-WAN backbone with prioritized real-time traffic.",
      "SIEM-based continuous threat detection.",
      "Growth-ready, segmented architecture for two new regional offices.",
    ],
    note: "Anonymized engagement deliverable. Organization details generalized; architecture and analysis are my own work.",
  },
  {
    slug: "healthcare-data-platform",
    title: "Healthcare Data Platform & HIPAA Compliance",
    category: "Database Architecture & Compliance",
    status: "case study",
    summary:
      "A complete DBMS solution for a research hospital — unifying fragmented clinical and research data into a single, HIPAA-aligned platform with role-based access, PHI encryption, and full auditability.",
    context:
      "A mid-size research hospital running both clinical operations and controlled drug studies was held back by fragmented, siloed legacy systems: no encryption at rest, password-only authentication, no centralized audit logging, and no way to support clinical-trial data requirements. The gaps threatened patient safety, research integrity, and regulatory compliance.",
    role: "Database & security architect (engagement deliverable)",
    timeframe: "2026",
    stack: ["Conceptual / logical / physical DB design", "RBAC", "AES-256 encryption", "HIPAA controls", "Audit logging", "Enterprise data modeling", "SQL"],
    challenge: [
      "Fragmented, siloed patient and research data causing redundant entry and error risk.",
      "No encryption at rest and weak, password-only authentication.",
      "No centralized audit logging — a direct HIPAA compliance failure.",
      "No structured support for clinical-trial data or interoperability with labs and insurers.",
    ],
    approach: [
      { title: "Designed the data model end to end", detail: "Delivered a full conceptual, logical, and physical database design unifying the electronic health record with the research and clinical-trial schema." },
      { title: "Engineered access around least privilege", detail: "Role-based access control scoped each department to only the data it needs, with full audit trails for every touch of protected health information." },
      { title: "Built compliance into the architecture", detail: "AES-256 encryption at rest, encrypted transport, and centralized audit logging aligned the platform with HIPAA from the schema up rather than bolting it on." },
      { title: "Planned for scale and governance", detail: "Recommended the DBMS product and hardware/software architecture, plus a law, ethics, and security management plan for growing patient and study volume." },
    ],
    outcomes: [
      { metric: "1", label: "Unified EHR + research platform" },
      { metric: "HIPAA", label: "Aligned controls & auditability" },
      { metric: "RBAC", label: "Least-privilege access to PHI" },
      { metric: "AES-256", label: "Encryption at rest & in transit" },
    ],
    highlights: [
      "Full conceptual-to-physical schema with an enterprise data model.",
      "Role-based access control and complete audit trails.",
      "Clinical-trial workflow support and lab/insurer interoperability.",
      "Law, ethics, and database-security management plan.",
    ],
    note: "Anonymized engagement deliverable. Organization details generalized; design and analysis are my own work.",
  },
  {
    slug: "security-awareness-program",
    title: "Security Awareness & Human-Risk Program",
    category: "Security Program & Human Risk",
    status: "case study",
    summary:
      "A comprehensive security-awareness and human-risk program for a mid-size enterprise with a weak security posture — ten interlocking policies, a stakeholder communication plan, and a culture shift from fear to transparency.",
    context:
      "A mid-size enterprise was operating with a critically low security posture: successful phishing attacks, recurring insider theft, no log collection, and vulnerability assessments run only once every three years. High turnover and low morale were fueling both unintentional errors and intentional insider threats. Acting in a CISO capacity, I designed a program to raise the posture from the human layer up.",
    role: "Security program lead / CISO capacity (engagement deliverable)",
    timeframe: "2026",
    stack: ["NIST SP 800-53", "Security awareness training", "Phishing simulation", "Separation of duties", "IDPS / SIEM", "Vulnerability management", "Insider-threat controls"],
    challenge: [
      "Successful phishing and social-engineering attacks from untrained staff.",
      "Insider theft enabled by no separation of duties and no log visibility.",
      "Stale, three-year vulnerability assessment cycle.",
      "High turnover and low morale eroding institutional security knowledge.",
    ],
    approach: [
      { title: "Assessed posture and human factors", detail: "Categorized the security posture and separated the drivers into human factors (unintentional vs. intentional threats) and organizational factors (data flow, work setting, readiness)." },
      { title: "Wrote ten interlocking policies", detail: "Mandatory awareness training and quarterly phishing simulations, separation of duties with mandatory vacation, AES-256 encryption, IDPS, centralized SIEM log management, media access control, and monthly vulnerability management — each mapped to NIST 800-53 controls with real-world use cases." },
      { title: "Tailored the communication plan", detail: "Distinct messaging for leadership (business enablement, click-through-rate reduction) and non-technical staff (relatable, empowering habits) to drive comprehension and buy-in." },
      { title: "Shifted the culture", detail: "Moved the organization from a culture of fear to one of transparency, where reporting a mistake early lets the team contain a threat in minutes." },
    ],
    outcomes: [
      { metric: "10", label: "Interlocking security policies" },
      { metric: "NIST", label: "800-53-aligned controls" },
      { metric: "Monthly", label: "Vulnerability scanning cadence" },
      { metric: "Human", label: "Firewall culture established" },
    ],
    highlights: [
      "Security awareness training with quarterly phishing simulations.",
      "Separation of duties + mandatory vacation to surface insider fraud.",
      "Centralized SIEM log management and daily monitoring.",
      "Stakeholder-specific communication and culture-change plan.",
    ],
    note: "Anonymized engagement deliverable. Organization details generalized; program design is my own work.",
  },
];

export type Involvement = {
  org: string;
  role: string;
  scope: string;
  icon: string;
  accent: "cyan" | "gold";
  points: string[];
};

export const community: Involvement[] = [
  {
    org: "Latinxs for Cybersecurity",
    role: "Founder",
    scope: "Community initiative",
    icon: "users",
    accent: "gold",
    points: [
      "Founded a community dedicated to advancing Latinx representation and access in cybersecurity.",
      "Mentorship, education, and outreach that open real doors into the field.",
      "Bridges culture and technical craft — protection built by and for the community.",
    ],
  },
  {
    org: "Raíces Cyber Org (RCO)",
    role: "Regional Community & Media Lead — NJ/NY & Ecuador",
    scope: "501(c)(3) nonprofit · NJ Chapter Lead",
    icon: "shield",
    accent: "cyan",
    points: [
      "Lead the New Jersey chapter's growth toward becoming an official Experiential Learning Community (ELC).",
      "Drive regional outreach and threat broadcasting, turning local cyber events into community awareness.",
      "Serve as onboarding liaison and cultural ambassador for new NJ/NY and Ecuador members.",
      "Produce digital content for the community, including the 4-part CyberShield AI webinar series.",
    ],
  },
];

export const stats: { value: string; label: string }[] = [
  { value: "4", label: "Specialist agents orchestrated" },
  { value: "MITRE", label: "ATT&CK-mapped threat reports" },
  { value: "~$0", label: "LLM cost at feed scale" },
  { value: "1", label: "Founder, full stack" },
];

export const nav: { label: string; href: string }[] = [
  { label: "Work", href: "/#universe" },
  { label: "What I Build", href: "/#build" },
  { label: "Case Studies", href: "/#cases" },
  { label: "About", href: "/#about" },
  { label: "Community", href: "/#community" },
  { label: "Contact", href: "/#contact" },
];
