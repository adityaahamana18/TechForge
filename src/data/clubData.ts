import { appPath, assetPath } from '../lib/sitePaths';

export type DomainId = string;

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
  eyebrow: 'MITS GWALIOR • STUDENT TECH CLUB',
  tagline: 'LEARN TOGETHER. BUILD SOMETHING REAL.',
  email: null as string | null,
  location: 'MITS Campus, Gola Ka Mandir, Gwalior, MP',
  copyrightYear: new Date().getFullYear(),
} as const;

export const navItems: NavItem[] = [
  { label: 'Home', href: appPath('/'), id: 'home' },
  { label: 'About', href: appPath('/about'), id: 'about' },
  { label: 'Domains', href: appPath('/domains'), id: 'domains' },
  { label: 'Events', href: appPath('/events'), id: 'events' },
  { label: 'Projects', href: appPath('/projects'), id: 'projects' },
  { label: 'Team', href: appPath('/team'), id: 'team' },
  { label: 'Impact', href: appPath('/impact'), id: 'impact' },
];

export const heroData = {
  eyebrow: 'MITS GWALIOR • STUDENT TECH CLUB',
  headlineLines: [
    'Build ideas into',
    'working software.',
  ],
  highlightedWord: 'software.',
  supportingText:
    'Learn web development, AI, mobile apps, security, and cloud tools by building projects with students at MITS Gwalior.',
  primaryCta: {
    label: 'Join TechForge',
    href: appPath('/join'),
  },
  secondaryCta: {
    label: 'Explore domains',
    href: appPath('/domains'),
  },
};

export const aboutData = {
  eyebrow: 'ABOUT TECHFORGE',
  heading: 'A place to learn by building.',
  storyLead:
    'TechForge is a student-led technology club at Madhav Institute of Technology & Science in Gwalior.',
  storyBody:
    'You do not need to be an expert to join. Pick an area that interests you, learn alongside other students, and take part in building projects together.',
  mission: {
    title: 'What we do',
    description:
      'Help students learn technology by sharing what they know and working together on practical projects.',
  },
  vision: {
    title: 'Who can join',
    description:
      'Anyone at MITS who is curious about technology and willing to learn with others.',
  },
  pillars: [
    {
      title: 'Learn by doing',
      detail:
        'Try new tools, make small things, and learn from the process as you go.',
    },
    {
      title: 'Work together',
      detail:
        'Bring different interests and skills to the same project, and help each other make progress.',
    },
    {
      title: 'Share what you learn',
      detail:
        'Ask questions, give feedback, and make it easier for the next student to get started.',
    },
  ],
};

export const domainsData: DomainItem[] = [
  {
    id: 'web',
    code: 'DOM-01',
    name: 'Web Development',
    shortDesc: 'Build websites and web apps, from the first screen to the database.',
    overview:
      'Learn how the interface, server, and database fit together. Make sites and apps that are useful and work well on different devices.',
    accent: 'blue',
    focusAreas: [
      'Building pages and reusable components',
      'Connecting an app to an API',
      'Working with databases and sign-in',
      'Making sites fast and accessible',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    deliverables: 'Websites, small apps, and tools for the campus community.',
  },
  {
    id: 'aiml',
    code: 'DOM-02',
    name: 'Artificial Intelligence & Machine Learning',
    shortDesc: 'Explore machine learning and try practical AI projects.',
    overview:
      'Start with Python and the basics of machine learning, then explore areas like data analysis, computer vision, or language models.',
    accent: 'violet',
    focusAreas: [
      'Python and machine learning basics',
      'Working with data',
      'Computer vision and language tools',
      'Testing how well a model works',
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'Scikit-Learn', 'FastAPI', 'Vector DBs'],
    deliverables: 'Small experiments and projects that explore AI and machine learning.',
  },
  {
    id: 'app',
    code: 'DOM-03',
    name: 'App Development',
    shortDesc: 'Create mobile apps for Android and iOS, from sketch to prototype.',
    overview:
      'Learn how mobile apps are designed and built, and try tools for making apps that work across different devices.',
    accent: 'cyan',
    focusAreas: [
      'Planning screens and navigation',
      'Saving data on a device',
      'Working with notifications and APIs',
      'Testing on different screen sizes',
    ],
    stack: ['React Native', 'Flutter', 'Kotlin', 'Swift', 'Firebase', 'Expo'],
    deliverables: 'Mobile app prototypes and tools for students.',
  },
  {
    id: 'cp',
    code: 'DOM-04',
    name: 'Competitive Programming & DSA',
    shortDesc: 'Practice algorithms and solve coding problems together.',
    overview:
      'Work through programming problems, learn common data structures, and get ready for coding contests at your own pace.',
    accent: 'blue',
    focusAreas: [
      'Data structures and algorithms',
      'Breaking a problem into steps',
      'Practising timed challenges',
      'Reviewing different solutions',
    ],
    stack: ['C++', 'Python', 'Java', 'STL', 'Algorithms', 'Mathematics'],
    deliverables: 'Practice sessions and friendly programming challenges.',
  },
  {
    id: 'security',
    code: 'DOM-05',
    name: 'Cybersecurity',
    shortDesc: 'Learn the basics of keeping websites and apps secure.',
    overview:
      'Explore common security issues and practice responsible testing in safe, controlled environments.',
    accent: 'cyan',
    focusAreas: [
      'Common website security issues',
      'Understanding network traffic',
      'Safer sign-in and data handling',
      'Beginner-friendly security challenges',
    ],
    stack: ['Linux', 'Burp Suite', 'Wireshark', 'Python', 'OWASP', 'Docker'],
    deliverables: 'Learning exercises and security checklists for student projects.',
  },
  {
    id: 'cloud',
    code: 'DOM-06',
    name: 'Cloud & DevOps',
    shortDesc: 'Learn how apps are hosted, updated, and kept running.',
    overview:
      'Try the tools used to run apps online, automate updates, and understand what happens when something goes wrong.',
    accent: 'violet',
    focusAreas: [
      'Running apps with containers',
      'Automating tests and updates',
      'Basic hosting and networking',
      'Reading logs and fixing issues',
    ],
    stack: ['Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'Nginx', 'Terraform'],
    deliverables: 'Simple deployment setups for student projects.',
  },
  {
    id: 'design',
    code: 'DOM-07',
    name: 'UI/UX Design',
    shortDesc: 'Design clear, easy-to-use experiences for web and mobile.',
    overview:
      'Learn how to plan a user experience, sketch ideas, make prototypes, and improve a design with feedback.',
    accent: 'blue',
    focusAreas: [
      'Sketching and prototyping ideas',
      'Planning clear user journeys',
      'Choosing type and colour',
      'Making designs easier to use',
    ],
    stack: ['Figma', 'Design Tokens', 'Prototyping', 'Motion Systems', 'CSS Architecture'],
    deliverables: 'Wireframes, prototypes, and visual design for projects.',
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
    id: 'proj-esitting',
    code: 'PROJECT 01',
    title: 'MITS Examination Seat Finder',
    subtitle: 'E-Sitting Management System',
    description:
      'Developed solely by TechForge, Centre for CST, for MITS Gwalior. Students can enter their enrollment number, exam date, and time slot to find their examination seat.',
    domain: 'Campus Utility',
    coverImage: assetPath('/images/project-esitting.svg'),
    stack: ['Student Portal', 'Seat Finder', 'MITS Gwalior'],
    githubUrl: null,
    liveUrl: 'https://mcq.esitting.mitsgwalior.in/',
    architectureNote:
      'Built solely by TechForge, Centre for CST, for Madhav Institute of Technology & Science, Gwalior.',
    isTemplate: false,
  },
  {
    id: 'proj-01',
    code: 'PROJECT 02',
    title: 'ForgeCloud Telemetry Console',
    subtitle: 'Cloud & Infrastructure Blueprint',
    description:
      'Reference showcase architecture for a unified student-project deployment dashboard tracking container health, build pipelines, and service latency in real time.',
    domain: 'Cloud & DevOps',
    coverImage: assetPath('/images/project-cloud.jpg'),
    stack: ['TypeScript', 'React', 'Docker', 'Go', 'Prometheus'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — official MITS Gwalior student repository and live deployment URL will be linked upon publication.',
    isTemplate: true,
  },
  {
    id: 'proj-02',
    code: 'PROJECT 03',
    title: 'NeuralGraph Knowledge Engine',
    subtitle: 'Applied AI & Retrieval Blueprint',
    description:
      'Reference AI architecture exploring semantic indexing, citation-grounded Q&A, and interactive concept graphs for engineering coursework and labs.',
    domain: 'AI & Machine Learning',
    coverImage: assetPath('/images/project-ai.jpg'),
    stack: ['Python', 'PyTorch', 'FastAPI', 'pgvector', 'Next.js'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — link your student AI team repository and hosted endpoint once released.',
    isTemplate: true,
  },
  {
    id: 'proj-03',
    code: 'PROJECT 04',
    title: 'AegisSec Audit Mesh',
    subtitle: 'Application Security Blueprint',
    description:
      'Reference cybersecurity toolkit designed to inspect student web deployments for misconfigurations, exposed secrets, and TLS hygiene.',
    domain: 'Cybersecurity',
    coverImage: assetPath('/images/project-security.jpg'),
    stack: ['Rust', 'Node.js', 'OWASP', 'Docker', 'Tailwind CSS'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'Reference showcase template — connect club security audit tooling and documentation when published.',
    isTemplate: true,
  },
  {
    id: 'proj-04',
    code: 'PROJECT 05',
    title: 'CampusPulse Companion',
    subtitle: 'Cross-Platform Mobile Blueprint',
    description:
      'Reference mobile-first application concept connecting club members with workshop schedules, project teams, and real-time campus notices.',
    domain: 'App Development',
    coverImage: assetPath('/images/project-mobile.jpg'),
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
    cycle: 'FOUNDATION',
    title: 'Founding Charter & Domain Setup',
    summary:
      'Establishing TechForge’s core engineering tracks, leadership structure, and peer mentorship model at MITS Gwalior.',
    tag: 'Charter',
    isPlaceholder: true,
  },
  {
    id: 'ms-02',
    cycle: 'COHORTS',
    title: 'Technical Cohorts & Onboarding',
    summary:
      'Inaugural cycle of hands-on Git workflows, foundational stack labs, and cross-domain squad formation.',
    tag: 'Workshops',
    isPlaceholder: true,
  },
  {
    id: 'ms-03',
    cycle: 'PROJECTS',
    title: 'Production Builds & Open Source',
    summary:
      'Transitioning student pods into shipping public repositories, campus utilities, and documented architecture.',
    tag: 'Releases',
    isPlaceholder: true,
  },
  {
    id: 'ms-04',
    cycle: 'EVENTS',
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
    label: 'Membership form',
    handle: 'Start an application',
    url: '#join-modal',
    description: 'Tell us which area of technology interests you.',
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
