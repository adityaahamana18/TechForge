export type DomainId =
  | 'web'
  | 'aiml'
  | 'app'
  | 'cp'
  | 'security'
  | 'cloud'
  | 'design';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface DomainItem {
  id: DomainId;
  code: string;
  name: string;
  shortDesc: string;
  overview: string;
  accent: 'blue' | 'violet' | 'cyan';
  focusAreas: string[];
  stack: string[];
  deliverables: string;
}

export type EventStatus = 'upcoming' | 'past';
export type EventCategory =
  | 'Hackathon'
  | 'Workshop'
  | 'Competition'
  | 'Community Session';

export interface ClubEvent {
  id: string;
  title: string;
  date: string;
  status: EventStatus;
  category: EventCategory;
  description: string;
  venue: string;
  /** Set to an external registration URL once live; null displays an informative placeholder modal. */
  registrationUrl: string | null;
  isPlaceholder: boolean;
  bannerTone: 'blue' | 'violet' | 'cyan' | 'indigo';
}

export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  domain: string;
  coverImage: string;
  stack: string[];
  /** Set to actual repo/demo URLs once student projects are published. */
  githubUrl: string | null;
  liveUrl: string | null;
  architectureNote: string;
  isTemplate: boolean;
}

export type TeamCategory =
  | 'Faculty Coordinator'
  | 'Club Leadership'
  | 'Technical Leads'
  | 'Domain Leads'
  | 'Core Team';

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  role: string;
  domain: string;
  category: TeamCategory;
  imageUrl?: string;
  /** Supply actual profile URLs when onboarding members; leave null until confirmed. */
  linkedinUrl: string | null;
  githubUrl: string | null;
  isPlaceholder: boolean;
}

export interface ImpactMetric {
  id: string;
  label: string;
  /**
   * Set `value` to a verified integer (e.g. 120) to enable the animated counter.
   * Keep as `null` until official numbers are confirmed.
   */
  value: number | null;
  suffix?: string;
  placeholderLabel: string;
  caption: string;
}

export interface TimelineMilestone {
  id: string;
  cycle: string;
  title: string;
  summary: string;
  tag: string;
  isPlaceholder: boolean;
}

export interface SocialLinkConfig {
  id: 'registration' | 'whatsapp' | 'instagram' | 'linkedin' | 'github';
  label: string;
  handle: string;
  /** Set `url` when the official club link is active; leave `null` while pending setup. */
  url: string | null;
  description: string;
}

/**
 * ============================================================================
 * CENTRALIZED TECHFORGE CONFIGURATION & DATA STORE
 * ============================================================================
 * Single source of truth for club identity, domains, events, projects, team,
 * impact metrics, and external channels. Designed for drop-in replacement by a
 * backend API or headless CMS.
 */
export const clubConfig = {
  name: 'TECHFORGE',
  institution: 'Madhav Institute of Technology & Science (MITS), Gwalior',
  institutionShort: 'MITS Gwalior',
  eyebrow: 'MITS GWALIOR • TECH COMMUNITY',
  tagline: 'ENGINEERED TO CREATE. BUILT TO INSPIRE.',
  email: null as string | null,
  location: 'MITS Campus, Gola Ka Mandir, Gwalior, MP',
  copyrightYear: new Date().getFullYear(),
} as const;

export const navItems: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Domains', href: '#domains', id: 'domains' },
  { label: 'Events', href: '#events', id: 'events' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Team', href: '#team', id: 'team' },
];

export const heroData = {
  eyebrow: 'MITS GWALIOR • TECH COMMUNITY',
  headlineLines: [
    "WE DON'T JUST",
    'BUILD TECHNOLOGY.',
    'WE FORGE THE FUTURE.',
  ],
  highlightedWord: 'FORGE',
  supportingText:
    'A community of builders, developers, innovators and problem solvers turning ambitious ideas into real-world technology.',
  primaryCta: {
    label: 'EXPLORE TECHFORGE',
    href: '#about',
  },
  secondaryCta: {
    label: 'BECOME A MEMBER',
    href: '#join',
  },
};

export const aboutData = {
  eyebrow: '01 // ECOSYSTEM & ETHOS',
  heading: 'BUILT BY CURIOSITY. POWERED BY INNOVATION.',
  storyLead:
    'TechForge is the student-led engineering and developer collective at Madhav Institute of Technology & Science, Gwalior — built for peers who prefer shipping real systems over passive theory.',
  storyBody:
    'Inside TechForge, students across disciplines collaborate in focused engineering pods: architecting web platforms, training applied machine learning models, hardening cloud pipelines, and solving algorithmic challenges together. Every initiative centers on peer mentorship, open-source rigor, and hands-on execution.',
  mission: {
    title: 'Our Mission',
    description:
      'Cultivate a rigorous, builder-first engineering culture on campus where curiosity translates directly into production-grade software, open collaboration, and technical leadership.',
  },
  vision: {
    title: 'Our Vision',
    description:
      'Establish MITS Gwalior as a recognized launchpad for high-caliber developers, systems thinkers, and technical founders shaping modern software ecosystems.',
  },
  pillars: [
    {
      code: 'P-01',
      title: 'Learning Through Building',
      detail:
        'Concepts stick when deployed. Members transition quickly from foundational syntax to shipping full-stack applications, ML pipelines, and real campus tools.',
    },
    {
      code: 'P-02',
      title: 'Cross-Domain Collaboration',
      detail:
        'Designers, systems engineers, AI researchers, and security enthusiasts work side by side in multidisciplinary squads mirroring real product teams.',
    },
    {
      code: 'P-03',
      title: 'Peer Mentorship & Open Source',
      detail:
        'Senior builders review code, lead architecture walkthroughs, and guide incoming batches through version control, clean abstractions, and public shipping.',
    },
  ],
};

export const domainsData: DomainItem[] = [
  {
    id: 'web',
    code: 'DOM-01',
    name: 'Web Development',
    shortDesc:
      'Architecting resilient full-stack applications, modern interfaces, and scalable API platforms.',
    overview:
      'Focused on production frontend architecture, server-side engineering, API design, database modeling, and web performance optimization.',
    accent: 'blue',
    focusAreas: [
      'Component Architecture & Design Systems',
      'REST & GraphQL API Engineering',
      'Database Schema Design & Auth Flows',
      'Core Web Vitals & Edge Deployment',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    deliverables: 'Campus web portals, developer tooling, and full-stack club platforms.',
  },
  {
    id: 'aiml',
    code: 'DOM-02',
    name: 'Artificial Intelligence & Machine Learning',
    shortDesc:
      'Designing applied neural systems, computer vision pipelines, and intelligent LLM workflows.',
    overview:
      'Bridging mathematical foundations with real-world model training, evaluation, retrieval-augmented generation, and inference deployment.',
    accent: 'violet',
    focusAreas: [
      'Deep Learning & Representation Models',
      'LLM Agents & Retrieval Pipelines (RAG)',
      'Computer Vision & Signal Processing',
      'Model Evaluation & Inference Serving',
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'Scikit-Learn', 'FastAPI', 'Vector DBs'],
    deliverables: 'Applied AI prototypes, research study circles, and intelligent campus assistants.',
  },
  {
    id: 'app',
    code: 'DOM-03',
    name: 'App Development',
    shortDesc:
      'Crafting fluid cross-platform and native mobile experiences engineered for daily utility.',
    overview:
      'From offline-first local persistence and native device sensors to crisp 60fps mobile gesture interactions and store-ready builds.',
    accent: 'cyan',
    focusAreas: [
      'Cross-Platform & Native UI Architecture',
      'State Synchronization & Offline Storage',
      'Real-Time Notifications & Telemetry',
      'Mobile Performance Profiling',
    ],
    stack: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Firebase', 'Expo'],
    deliverables: 'Student utility apps, event companion tools, and mobile-first products.',
  },
  {
    id: 'cp',
    code: 'DOM-04',
    name: 'Competitive Programming & DSA',
    shortDesc:
      'Sharpening algorithmic reasoning, complexity analysis, and high-pressure problem solving.',
    overview:
      'Structured problem-solving tracks covering graph theory, dynamic programming, greedy paradigms, and contest strategy.',
    accent: 'blue',
    focusAreas: [
      'Data Structures & Complexity Optimization',
      'Dynamic Programming & Graph Algorithms',
      'Timed Contest Simulation & Upsolving',
      'Technical Interview Problem Patterns',
    ],
    stack: ['C++', 'Python', 'Java', 'STL', 'Algorithms', 'Mathematics'],
    deliverables: 'Weekly upsolving cohorts, campus coding ladders, and ICPC preparation.',
  },
  {
    id: 'security',
    code: 'DOM-05',
    name: 'Cybersecurity',
    shortDesc:
      'Exploring defensive systems, application hardening, network analysis, and ethical CTF challenges.',
    overview:
      'Hands-on security engineering covering threat modeling, web application vulnerabilities, cryptography primitives, and secure-by-default code.',
    accent: 'cyan',
    focusAreas: [
      'Web & API Vulnerability Assessment',
      'Network Forensics & Traffic Analysis',
      'Applied Cryptography & Auth Hardening',
      'Capture The Flag (CTF) Engineering',
    ],
    stack: ['Linux', 'Burp Suite', 'Wireshark', 'Python', 'OWASP', 'Docker'],
    deliverables: 'Security audits for student projects, CTF workshops, and hardening guides.',
  },
  {
    id: 'cloud',
    code: 'DOM-06',
    name: 'Cloud & DevOps',
    shortDesc:
      'Automating container orchestration, CI/CD delivery pipelines, and observable cloud infrastructure.',
    overview:
      'Making deployments deterministic, reproducible, and observable through modern infrastructure-as-code and Linux systems engineering.',
    accent: 'violet',
    focusAreas: [
      'Containerization & Multi-Stage Builds',
      'Automated CI/CD Testing & Release',
      'Reverse Proxies, TLS & Load Balancing',
      'Metrics, Logging & System Observability',
    ],
    stack: ['Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'Nginx', 'Terraform'],
    deliverables: 'Zero-downtime hosting pipelines for TechForge and MITS student initiatives.',
  },
  {
    id: 'design',
    code: 'DOM-07',
    name: 'UI/UX Design',
    shortDesc:
      'Shaping human-centered digital products with intentional typography, systems, and motion.',
    overview:
      'Treating design as functional engineering: information architecture, interactive prototyping, accessibility contrast, and tokenized design systems.',
    accent: 'blue',
    focusAreas: [
      'Design Systems & Component Tokens',
      'User Flows & Information Architecture',
      'Interactive Prototyping & Micro-Motion',
      'WCAG Accessibility & Visual Hierarchy',
    ],
    stack: ['Figma', 'Design Tokens', 'Prototyping', 'Motion Systems', 'CSS Architecture'],
    deliverables: 'Product interfaces, brand systems, and interactive prototypes for build teams.',
  },
];

export const eventsData: ClubEvent[] = [
  {
    id: 'evt-upcoming-hackathon',
    title: 'Flagship Campus Hackathon — Title TBA',
    date: 'Date TBA • Upcoming Semester',
    status: 'upcoming',
    category: 'Hackathon',
    description:
      'Multi-track engineering sprint inviting MITS Gwalior builders to prototype and ship working solutions. Finalized theme and registration window will be announced soon.',
    venue: 'MITS Gwalior Campus (Venue TBA)',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'blue',
  },
  {
    id: 'evt-upcoming-workshop',
    title: 'Hands-On Engineering Workshop — Topic TBA',
    date: 'Date TBA • Monthly Cohort',
    status: 'upcoming',
    category: 'Workshop',
    description:
      'Practical guided build session covering modern software architecture, collaborative Git workflows, and live cloud deployment.',
    venue: 'Technical Lab / Seminar Hall (TBA)',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'violet',
  },
  {
    id: 'evt-upcoming-competition',
    title: 'Algorithmic & Systems Challenge — Cycle TBA',
    date: 'Date TBA • Contest Window',
    status: 'upcoming',
    category: 'Competition',
    description:
      'Timed technical problem-solving competition designed to test data structures, debugging speed, and systems thinking.',
    venue: 'Hybrid / Campus Lab (TBA)',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'cyan',
  },
  {
    id: 'evt-upcoming-session',
    title: 'Builder Sync & Architecture Review — Session TBA',
    date: 'Date TBA • Community Meetup',
    status: 'upcoming',
    category: 'Community Session',
    description:
      'Open peer meetup featuring live student project demos, code critiques, and multidisciplinary team formation.',
    venue: 'MITS Campus (Venue TBA)',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'indigo',
  },
  {
    id: 'evt-past-workshop',
    title: 'Technical Workshop Archive — Slot 01',
    date: 'Archive Date • Pending Record',
    status: 'past',
    category: 'Workshop',
    description:
      'Archive slot reserved for completed TechForge technical workshops, speaker resources, and reference repositories.',
    venue: 'MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'cyan',
  },
  {
    id: 'evt-past-session',
    title: 'Community Session Archive — Slot 02',
    date: 'Archive Date • Pending Record',
    status: 'past',
    category: 'Community Session',
    description:
      'Archive slot reserved for past community talks, open-source onboarding drives, and semester retrospectives.',
    venue: 'MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: true,
    bannerTone: 'violet',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-01',
    code: 'PRJ // 01',
    title: 'ForgeCloud Telemetry Console',
    subtitle: 'Cloud & Infrastructure Blueprint',
    description:
      'Reference showcase architecture for a unified student-project deployment dashboard tracking container health, build pipelines, and service latency in real time.',
    domain: 'Cloud & DevOps',
    coverImage: '/images/project-cloud.jpg',
    stack: ['TypeScript', 'React', 'Docker', 'Go', 'Prometheus'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — official MITS Gwalior student repository and live deployment URL will be linked upon publication.',
    isTemplate: true,
  },
  {
    id: 'proj-02',
    code: 'PRJ // 02',
    title: 'NeuralGraph Knowledge Engine',
    subtitle: 'Applied AI & Retrieval Blueprint',
    description:
      'Reference AI architecture exploring semantic indexing, citation-grounded Q&A, and interactive concept graphs for engineering coursework and labs.',
    domain: 'AI & Machine Learning',
    coverImage: '/images/project-ai.jpg',
    stack: ['Python', 'PyTorch', 'FastAPI', 'pgvector', 'Next.js'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — link your student AI team repository and hosted endpoint once released.',
    isTemplate: true,
  },
  {
    id: 'proj-03',
    code: 'PRJ // 03',
    title: 'AegisSec Audit Mesh',
    subtitle: 'Application Security Blueprint',
    description:
      'Reference cybersecurity toolkit designed to inspect student web deployments for misconfigurations, exposed secrets, and TLS hygiene.',
    domain: 'Cybersecurity',
    coverImage: '/images/project-security.jpg',
    stack: ['Rust', 'Node.js', 'OWASP', 'Docker', 'Tailwind CSS'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — connect club security audit tooling and documentation when published.',
    isTemplate: true,
  },
  {
    id: 'proj-04',
    code: 'PRJ // 04',
    title: 'CampusPulse Companion',
    subtitle: 'Cross-Platform Mobile Blueprint',
    description:
      'Reference mobile-first application concept connecting club members with workshop schedules, project teams, and real-time campus notices.',
    domain: 'App Development',
    coverImage: '/images/project-mobile.jpg',
    stack: ['React Native', 'TypeScript', 'Expo', 'PostgreSQL', 'Motion'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — attach official student mobile builds and release artifacts when ready.',
    isTemplate: true,
  },
];

export const teamData: TeamMember[] = [
  {
    id: 'tm-faculty-01',
    name: 'Faculty Coordinator — TBA',
    initials: 'FC',
    role: 'Faculty Coordinator',
    domain: 'Institutional Guidance • MITS Gwalior',
    category: 'Faculty Coordinator',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-lead-01',
    name: 'Club Lead — TBA',
    initials: 'CL',
    role: 'Club Lead',
    domain: 'Strategy & Community Operations',
    category: 'Club Leadership',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-lead-02',
    name: 'Co-Lead — TBA',
    initials: 'VL',
    role: 'Co-Lead',
    domain: 'Programs & Cross-Domain Execution',
    category: 'Club Leadership',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-tech-01',
    name: 'Technical Lead — TBA',
    initials: 'TL',
    role: 'Technical Lead',
    domain: 'Systems Architecture & Engineering',
    category: 'Technical Leads',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-tech-02',
    name: 'Infrastructure Lead — TBA',
    initials: 'IL',
    role: 'Open Source & Infra Lead',
    domain: 'Cloud, CI/CD & Code Standards',
    category: 'Technical Leads',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-dom-01',
    name: 'Web Domain Lead — TBA',
    initials: 'WD',
    role: 'Domain Lead',
    domain: 'Web Development',
    category: 'Domain Leads',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-dom-02',
    name: 'AI/ML Domain Lead — TBA',
    initials: 'AI',
    role: 'Domain Lead',
    domain: 'AI & Machine Learning',
    category: 'Domain Leads',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-dom-03',
    name: 'Design & UX Lead — TBA',
    initials: 'UX',
    role: 'Domain Lead',
    domain: 'UI/UX & Product Systems',
    category: 'Domain Leads',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-core-01',
    name: 'Core Member 01 — TBA',
    initials: '01',
    role: 'Core Team Member',
    domain: 'App Development & Integrations',
    category: 'Core Team',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'tm-core-02',
    name: 'Core Member 02 — TBA',
    initials: '02',
    role: 'Core Team Member',
    domain: 'Competitive Programming & DSA',
    category: 'Core Team',
    imageUrl: '',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: true,
  },
];

export const impactMetrics: ImpactMetric[] = [
  {
    id: 'metric-members',
    label: 'Active Members',
    value: null,
    suffix: '+',
    placeholderLabel: 'TBA',
    caption: 'Cross-disciplinary student builders',
  },
  {
    id: 'metric-projects',
    label: 'Shipped Projects',
    value: null,
    suffix: '+',
    placeholderLabel: 'TBA',
    caption: 'Open-source & campus builds',
  },
  {
    id: 'metric-events',
    label: 'Technical Events',
    value: null,
    suffix: '+',
    placeholderLabel: 'TBA',
    caption: 'Flagship sprints & tech showcases',
  },
  {
    id: 'metric-workshops',
    label: 'Hands-On Workshops',
    value: null,
    suffix: '+',
    placeholderLabel: 'TBA',
    caption: 'Peer-led engineering cohorts',
  },
  {
    id: 'metric-hackathons',
    label: 'Hackathon Teams',
    value: null,
    suffix: '+',
    placeholderLabel: 'TBA',
    caption: 'Campus & national participation',
  },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'ms-01',
    cycle: 'PHASE 01 // FOUNDATION',
    title: 'Founding Charter & Domain Setup',
    summary:
      'Establishing TechForge’s core engineering tracks, leadership structure, and peer mentorship model at MITS Gwalior.',
    tag: 'Charter',
    isPlaceholder: true,
  },
  {
    id: 'ms-02',
    cycle: 'PHASE 02 // COHORTS',
    title: 'Technical Cohorts & Onboarding',
    summary:
      'Inaugural cycle of hands-on Git workflows, foundational stack labs, and cross-domain squad formation.',
    tag: 'Workshops',
    isPlaceholder: true,
  },
  {
    id: 'ms-03',
    cycle: 'PHASE 03 // SHIPPING',
    title: 'Production Builds & Open Source',
    summary:
      'Transitioning student pods into shipping public repositories, campus utilities, and documented architecture.',
    tag: 'Releases',
    isPlaceholder: true,
  },
  {
    id: 'ms-04',
    cycle: 'PHASE 04 // HACKATHONS',
    title: 'Flagship Sprints & Campus Impact',
    summary:
      'Hosting collaborative build sprints and representing MITS Gwalior across inter-collegiate hackathons.',
    tag: 'Impact',
    isPlaceholder: true,
  },
];

export const communityLinks: SocialLinkConfig[] = [
  {
    id: 'registration',
    label: 'Membership Registration',
    handle: 'Campus Intake Form',
    url: '#join-modal',
    description: 'Apply to join a TechForge engineering domain at MITS Gwalior.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Community',
    handle: 'Invite Link Pending',
    url: null,
    description: 'Community announcement group for MITS Gwalior students.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: 'Official Handle Pending',
    url: null,
    description: 'Event highlights, build recaps, and club announcements.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'Official Page Pending',
    url: null,
    description: 'Community milestones, collaborations, and member spotlights.',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'Organization Pending',
    url: null,
    description: 'Open-source repositories, starter kits, and club builds.',
  },
];
