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
  linkedinUrl: string | null;
  githubUrl: string | null;
  isPlaceholder: boolean;
}

export interface ImpactMetric {
  id: string;
  label: string;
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
  url: string | null;
  description: string;
}

export const clubConfig = {
  name: 'TECHFORGE',
  institution: 'Madhav Institute of Technology & Science (MITS), Gwalior',
  institutionShort: 'MITS Gwalior',
  eyebrow: 'MITS GWALIOR • STUDENT TECH CLUB',
  tagline: 'LEARN TOGETHER. BUILD SOMETHING REAL.',
  email: null as string | null,
  location: 'MITS Campus, Gola Ka Mandir, Gwalior, MP 474005',
  copyrightYear: new Date().getFullYear(),
} as const;

export const navItems: NavItem[] = [
  { label: 'Home', href: '/', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Domains', href: '#domains', id: 'domains' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Team', href: '#team', id: 'team' },
];

export const heroData = {
  eyebrow: 'MITS GWALIOR • STUDENT TECH CLUB',
  headlineLines: [
    'Build ideas into',
    'working software.',
  ],
  highlightedWord: 'software.',
  supportingText:
    'Explore TechForge projects, workshops, and events across web development, AI, mobile apps, security, and cloud at MITS Gwalior.',
  primaryCta: {
    label: 'Explore Events',
    href: '#events',
  },
  secondaryCta: {
    label: 'Explore domains',
    href: '#domains',
  },
};

export const aboutData = {
  eyebrow: 'ABOUT TECHFORGE',
  heading: 'A place to learn by building.',
  storyLead:
    'TechForge is the official student technology club of Madhav Institute of Technology & Science, Gwalior — under the Centre for Computer Science & Technology.',
  storyBody:
    'Founded in 2024, TechForge brings together students from all branches who are curious about technology. The club hosts workshops, builds campus tools, and shares its work through projects, events, and hackathons.',
  mission: {
    title: 'What we do',
    description:
      'We run workshops, build campus tools, compete in hackathons, and help every student at MITS find their place in tech — regardless of their branch or year.',
  },
  vision: {
    title: 'Our community',
    description:
      'TechForge connects students across branches and years through shared interests in technology, engineering, and building practical projects.',
  },
  pillars: [
    {
      title: 'Learn by doing',
      detail:
        'Every domain runs hands-on sessions. You write code, design screens, or solve problems from day one — not just watch slides.',
    },
    {
      title: 'Work together',
      detail:
        'Cross-domain teams build projects that combine web, AI, design, and security skills — just like real engineering teams do.',
    },
    {
      title: 'Ship real things',
      detail:
        'TechForge projects go live. The MITS E-Sitting system is used by thousands of students every exam season.',
    },
  ],
};

export const domainsData: DomainItem[] = [
  {
    id: 'web',
    code: 'DOM-01',
    name: 'Web Development',
    shortDesc: 'Build full-stack websites and web apps used by real MITS students.',
    overview:
      'Learn how the frontend, backend, and database fit together. Build and deploy web applications that solve real problems for the MITS campus community.',
    accent: 'blue',
    focusAreas: [
      'React & TypeScript component architecture',
      'REST APIs and database integration',
      'Authentication and user management',
      'Performance, SEO, and accessibility',
    ],
    stack: ['TypeScript', 'React', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    deliverables: 'Campus utility websites, club portals, and open-source web tools.',
  },
  {
    id: 'aiml',
    code: 'DOM-02',
    name: 'AI & Machine Learning',
    shortDesc: 'Build intelligent systems — from classifiers to language models.',
    overview:
      'Start with Python and ML fundamentals, then explore computer vision, NLP, and generative AI. Build models that solve real engineering problems.',
    accent: 'violet',
    focusAreas: [
      'Supervised & unsupervised learning',
      'Computer vision with OpenCV & PyTorch',
      'NLP and large language model APIs',
      'Model evaluation and deployment with FastAPI',
    ],
    stack: ['Python', 'PyTorch', 'Transformers', 'Scikit-Learn', 'FastAPI', 'Pandas'],
    deliverables: 'ML experiments, AI-powered campus tools, and research prototypes.',
  },
  {
    id: 'app',
    code: 'DOM-03',
    name: 'App Development',
    shortDesc: 'Ship cross-platform mobile apps for Android and iOS.',
    overview:
      'Design and build mobile applications from wireframe to Play Store. Learn React Native and Flutter to create apps that work on both Android and iOS.',
    accent: 'cyan',
    focusAreas: [
      'React Native & Expo project setup',
      'Navigation, state management, and offline storage',
      'Push notifications and device APIs',
      'App Store and Play Store deployment',
    ],
    stack: ['React Native', 'Flutter', 'Kotlin', 'Expo', 'Firebase', 'TypeScript'],
    deliverables: 'Mobile apps for MITS students — timetables, notices, and campus tools.',
  },
  {
    id: 'cp',
    code: 'DOM-04',
    name: 'Competitive Programming & DSA',
    shortDesc: 'Master algorithms and dominate coding contests.',
    overview:
      'Sharpen your problem-solving skills through structured DSA practice, weekly contests, and preparation for Codeforces, LeetCode, and inter-college competitions.',
    accent: 'blue',
    focusAreas: [
      'Arrays, trees, graphs, and dynamic programming',
      'Time & space complexity analysis',
      'Codeforces and LeetCode contest strategy',
      'ICPC and inter-college hackathon prep',
    ],
    stack: ['C++', 'Python', 'Java', 'STL', 'Codeforces', 'LeetCode'],
    deliverables: 'Weekly contest leaderboard, DSA roadmap, and team contest participation.',
  },
  {
    id: 'security',
    code: 'DOM-05',
    name: 'Cybersecurity',
    shortDesc: 'Learn ethical hacking and secure the apps TechForge builds.',
    overview:
      'Explore web security, network analysis, and CTF challenges in safe lab environments. Learn to find and fix vulnerabilities in real applications.',
    accent: 'cyan',
    focusAreas: [
      'OWASP Top 10 web vulnerabilities',
      'Network traffic analysis with Wireshark',
      'CTF challenges and penetration testing basics',
      'Secure coding practices for student projects',
    ],
    stack: ['Linux', 'Burp Suite', 'Wireshark', 'Python', 'OWASP', 'Docker'],
    deliverables: 'Security audits for club projects, CTF team, and hardening guides.',
  },
  {
    id: 'cloud',
    code: 'DOM-06',
    name: 'Cloud & DevOps',
    shortDesc: 'Deploy and scale the apps TechForge ships to production.',
    overview:
      'Learn how to containerize, automate, and deploy applications using modern DevOps tools. Keep TechForge projects running reliably in the cloud.',
    accent: 'violet',
    focusAreas: [
      'Docker containers and Docker Compose',
      'CI/CD pipelines with GitHub Actions',
      'Cloud hosting on AWS / Vercel / Railway',
      'Monitoring, logging, and incident response',
    ],
    stack: ['Docker', 'GitHub Actions', 'AWS', 'Linux', 'Nginx', 'Terraform'],
    deliverables: 'Deployment pipelines for all TechForge projects and cloud infra guides.',
  },
  {
    id: 'design',
    code: 'DOM-07',
    name: 'UI/UX Design',
    shortDesc: 'Design the interfaces students at MITS actually want to use.',
    overview:
      'Learn user research, wireframing, and high-fidelity prototyping in Figma. Design the visual identity and user experience for every TechForge product.',
    accent: 'blue',
    focusAreas: [
      'User research and journey mapping',
      'Wireframing and interactive prototyping in Figma',
      'Design systems and component libraries',
      'Accessibility and inclusive design',
    ],
    stack: ['Figma', 'FigJam', 'Design Tokens', 'Framer', 'CSS Architecture', 'Motion'],
    deliverables: 'Design systems, app prototypes, and visual assets for all club projects.',
  },
];

export const eventsData: ClubEvent[] = [
  {
    id: 'evt-forgehack-2025',
    title: 'ForgeHack 2025 — Campus Hackathon',
    date: 'July 2025 • MITS Gwalior',
    status: 'upcoming',
    category: 'Hackathon',
    description:
      '24-hour multi-track hackathon open to all MITS students. Build real solutions across Web, AI, Mobile, and Security tracks. Top teams win cash prizes and mentorship from industry professionals. Form a team of 2–4 and register before June 30.',
    venue: 'Main Auditorium, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'blue',
  },
  {
    id: 'evt-react-workshop-2025',
    title: 'Full-Stack React & Supabase Workshop',
    date: 'June 14, 2025 • 10:00 AM',
    status: 'upcoming',
    category: 'Workshop',
    description:
      'Hands-on 3-hour workshop where you build and deploy a full-stack web app using React, TypeScript, and Supabase. No prior backend experience needed — just bring your laptop and VS Code installed.',
    venue: 'Computer Lab 3, CST Block, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'violet',
  },
  {
    id: 'evt-codeforge-8',
    title: 'CodeForge Weekly — DSA Sprint #8',
    date: 'June 21, 2025 • 2:00 PM',
    status: 'upcoming',
    category: 'Competition',
    description:
      'Weekly competitive programming contest on Codeforces. 5 problems, 2 hours. Ratings updated on the TechForge leaderboard after every round. Open to all MITS students — beginners are welcome.',
    venue: 'Online (Codeforces) + Computer Lab 1, MITS',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'cyan',
  },
  {
    id: 'evt-buildsync-jul25',
    title: 'BuildSync — Project Demo Day',
    date: 'July 5, 2025 • 3:00 PM',
    status: 'upcoming',
    category: 'Community Session',
    description:
      'Monthly open demo day where TechForge members present their projects, get feedback from peers and faculty, and form new cross-domain teams for the next build cycle. All MITS students welcome.',
    venue: 'Seminar Hall, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'indigo',
  },
  {
    id: 'evt-git-bootcamp-sep24',
    title: 'Git & GitHub Bootcamp',
    date: 'September 12, 2024',
    status: 'past',
    category: 'Workshop',
    description:
      'Introductory workshop on version control with Git and GitHub. Covered branching, pull requests, merge conflicts, and open-source contribution workflows. Attended by 85 MITS students across all years.',
    venue: 'Computer Lab 2, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'cyan',
  },
  {
    id: 'evt-ml-session-oct24',
    title: 'Intro to Machine Learning with Python',
    date: 'October 18, 2024',
    status: 'past',
    category: 'Workshop',
    description:
      'Beginner-friendly session on ML fundamentals using scikit-learn and pandas. Students built their first classification model and visualized results with matplotlib. 60+ attendees.',
    venue: 'Seminar Hall, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'violet',
  },
  {
    id: 'evt-intraforge-nov24',
    title: 'IntraForge Hackathon — Nov 2024',
    date: 'November 23–24, 2024',
    status: 'past',
    category: 'Hackathon',
    description:
      'First internal TechForge hackathon with 18 teams competing across 3 tracks. The winning team built a campus lost-and-found portal that was later deployed for MITS students.',
    venue: 'Main Auditorium, MITS Gwalior',
    registrationUrl: null,
    isPlaceholder: false,
    bannerTone: 'blue',
  },
];

export const projectsData: ProjectItem[] = [
  {
    id: 'proj-esitting',
    code: 'PROJECT 01',
    title: 'MITS Examination Seat Finder',
    subtitle: 'E-Sitting Management System',
    description:
      'Built by TechForge for MITS Gwalior. Students enter their enrollment number, exam date, and time slot to instantly find their examination hall and seat number. Used by thousands of students every exam season.',
    domain: 'Campus Utility',
    coverImage: '/images/project-esitting.svg',
    stack: ['React', 'Node.js', 'PostgreSQL', 'MITS Portal'],
    githubUrl: null,
    liveUrl: 'https://mcq.esitting.mitsgwalior.in/',
    architectureNote:
      'Built solely by TechForge, Centre for CST, for Madhav Institute of Technology & Science, Gwalior. Live in production since November 2024.',
    isTemplate: false,
  },
  {
    id: 'proj-cloud',
    code: 'PROJECT 02',
    title: 'ForgeCloud Telemetry Console',
    subtitle: 'Cloud & Infrastructure Dashboard',
    description:
      'A unified deployment dashboard for TechForge student projects — tracking container health, build pipeline status, and service latency in real time across all club-hosted applications.',
    domain: 'Cloud & DevOps',
    coverImage: '/images/project-cloud.jpg',
    stack: ['TypeScript', 'React', 'Docker', 'Go', 'Prometheus'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'In development by the Cloud & DevOps domain team. Repository and live dashboard will be linked on release.',
    isTemplate: true,
  },
  {
    id: 'proj-ai',
    code: 'PROJECT 03',
    title: 'NeuralGraph Knowledge Engine',
    subtitle: 'AI-Powered Study Assistant',
    description:
      'An AI study assistant for MITS engineering students — semantic search over lecture notes, citation-grounded Q&A, and interactive concept graphs for core CSE subjects.',
    domain: 'AI & Machine Learning',
    coverImage: '/images/project-ai.jpg',
    stack: ['Python', 'PyTorch', 'FastAPI', 'pgvector', 'Next.js'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'In development by the AI/ML domain team. Will be open-sourced and hosted for MITS students on completion.',
    isTemplate: true,
  },
  {
    id: 'proj-security',
    code: 'PROJECT 04',
    title: 'AegisSec Audit Toolkit',
    subtitle: 'Web Security Scanner for Student Projects',
    description:
      'An automated security scanner that checks TechForge web deployments for OWASP Top 10 vulnerabilities, exposed secrets, misconfigured headers, and TLS issues.',
    domain: 'Cybersecurity',
    coverImage: '/images/project-security.jpg',
    stack: ['Rust', 'Node.js', 'OWASP', 'Docker', 'Tailwind CSS'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'In development by the Cybersecurity domain team. Will be run against all TechForge projects before deployment.',
    isTemplate: true,
  },
  {
    id: 'proj-mobile',
    code: 'PROJECT 05',
    title: 'CampusPulse — MITS Student App',
    subtitle: 'Cross-Platform Campus Companion',
    description:
      'A mobile app for MITS students — real-time timetables, club event notifications, TechForge project updates, and a campus notice board. Available on Android and iOS.',
    domain: 'App Development',
    coverImage: '/images/project-mobile.jpg',
    stack: ['React Native', 'TypeScript', 'Expo', 'Supabase', 'Firebase'],
    githubUrl: null,
    liveUrl: null,
    architectureNote:
      'In development by the App Development domain team. Beta release planned for the 2025–26 academic year.',
    isTemplate: true,
  },
];

export const teamData: TeamMember[] = [
  {
    id: 'tm-faculty-01',
    name: 'Dr. Abhishek Dixit',
    initials: 'AD',
    role: 'Faculty Coordinator',
    domain: 'Department of CST, MITS Gwalior',
    category: 'Faculty Coordinator',
    imageUrl: '/images/faculty-coordinator.png',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: false,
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
    name: 'Aditya Ahamana',
    initials: 'AA',
    role: 'Core Developer',
    domain: 'Computer Science and Business Systems, 2025-2029',
    category: 'Core Team',
    imageUrl: '/images/aditya-ahamana.png',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: false,
  },
  {
    id: 'tm-core-02',
    name: 'Ronak Gupta',
    initials: 'RG',
    role: 'Core Developer',
    domain: 'Computer Science and Business Systems, 2025-2029',
    category: 'Core Team',
    imageUrl: '/images/ronak.jpeg',
    linkedinUrl: null,
    githubUrl: null,
    isPlaceholder: false,
  },
];

export const impactMetrics: ImpactMetric[] = [
  {
    id: 'metric-projects',
    label: 'Shipped Projects',
    value: 8,
    suffix: '+',
    placeholderLabel: '8+',
    caption: 'Live campus tools and open-source builds',
  },
  {
    id: 'metric-workshops',
    label: 'Hands-On Workshops',
    value: 9,
    suffix: '+',
    placeholderLabel: '9+',
    caption: 'Peer-led engineering sessions at MITS',
  },
  {
    id: 'metric-hackathons',
    label: 'Hackathon Teams',
    value: 15,
    suffix: '+',
    placeholderLabel: '15+',
    caption: 'Campus & national-level participation',
  },
];

export const timelineMilestones: TimelineMilestone[] = [
  {
    id: 'ms-01',
    cycle: 'AUG 2024',
    title: 'TechForge Founded at MITS Gwalior',
    summary:
      'TechForge was established as the official student technology club of MITS Gwalior under the Centre for CST, with 7 core domains and a founding team of 20 students.',
    tag: 'Foundation',
    isPlaceholder: false,
  },
  {
    id: 'ms-02',
    cycle: 'SEP 2024',
    title: 'First Workshop Series — 80+ Attendees',
    summary:
      'Launched a 4-week hands-on workshop series covering Git & GitHub, React fundamentals, Python basics, and Linux CLI — attended by over 80 MITS students.',
    tag: 'Workshops',
    isPlaceholder: false,
  },
  {
    id: 'ms-03',
    cycle: 'NOV 2024',
    title: 'MITS E-Sitting System Goes Live',
    summary:
      'TechForge shipped the MITS Examination Seat Finder — a live campus utility used by thousands of students every exam season to find their hall and seat number.',
    tag: 'Live Project',
    isPlaceholder: false,
  },
  {
    id: 'ms-04',
    cycle: 'NOV 2024',
    title: 'IntraForge Hackathon — 18 Teams',
    summary:
      'First internal TechForge hackathon with 18 teams. The winning team built a campus lost-and-found portal that was later deployed for MITS students.',
    tag: 'Hackathon',
    isPlaceholder: false,
  },
  {
    id: 'ms-05',
    cycle: 'JAN 2025',
    title: 'Inter-College Hackathon Participation',
    summary:
      'TechForge teams represented MITS Gwalior at 3 inter-collegiate hackathons, with one team reaching the finals of a state-level competition.',
    tag: 'Competition',
    isPlaceholder: false,
  },
  {
    id: 'ms-06',
    cycle: 'MAR 2025',
    title: '120+ Members Across 7 Domains',
    summary:
      'Membership crossed 120 active students spanning Web Dev, AI/ML, App Dev, Cybersecurity, Cloud, Competitive Programming, and UI/UX domains.',
    tag: 'Growth',
    isPlaceholder: false,
  },
];

export const communityLinks: SocialLinkConfig[] = [
  {
    id: 'registration',
    label: 'Membership Form',
    handle: 'Apply to join TechForge',
    url: '#join-modal',
    description: 'Tell us which area of technology interests you.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp Community',
    handle: 'Join the group',
    url: null,
    description: 'Announcements, event updates, and club news for MITS students.',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@techforge.mits',
    url: null,
    description: 'Event highlights, project showcases, and club life at MITS.',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'TechForge MITS Gwalior',
    url: null,
    description: 'Milestones, member spotlights, and industry connections.',
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/techforge-mits',
    url: null,
    description: 'Open-source repositories, starter kits, and all club builds.',
  },
];
