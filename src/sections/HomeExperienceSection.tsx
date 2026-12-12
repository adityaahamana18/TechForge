import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowDownToLine,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Github,
  Palette,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { aboutData, type DomainId } from '../data/clubData';
import { MagneticButton } from '../components/MagneticButton';
import { useSiteContent } from '../lib/SiteContentContext';
import { appPath } from '../lib/sitePaths';

const featureIcons = [Code2, BrainCircuit, Smartphone, Terminal, ShieldCheck, Cloud];
const featureCopy: Record<DomainId, { title: string; description: string }> = {
  web: {
    title: 'Web development',
    description: 'Build a web interface, connect an API, and store project data.',
  },
  aiml: {
    title: 'Applied AI',
    description: 'Use Python and public datasets to test a machine-learning idea.',
  },
  app: {
    title: 'Mobile apps',
    description: 'Sketch, build, and test an app for Android or iOS.',
  },
  cp: {
    title: 'Algorithms and DSA',
    description: 'Practise data structures and compare solutions with other students.',
  },
  security: {
    title: 'Application security',
    description: 'Learn web security basics in controlled, permission-based labs.',
  },
  cloud: {
    title: 'Cloud operations',
    description: 'Deploy student projects and inspect logs when services fail.',
  },
  design: {
    title: 'Product design',
    description: 'Plan a user flow, make a prototype, and test it with peers.',
  },
};

const techStack = [
  'TypeScript',
  'React',
  'Python',
  'Node.js',
  'Git',
  'Linux',
  'Figma',
  'PostgreSQL',
];

function Reveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}

function CountUp({ value, suffix = '' }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setCount(value);
      return;
    }
    if (!('IntersectionObserver' in window)) {
      setCount(value);
      return;
    }

    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const start = performance.now();
        const duration = 950;
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setCount(Math.round(value * eased));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export function HomeExperienceSection() {
  const { copy, domains } = useSiteContent();
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const codeSample = `const techForge = {\n  home: "MITS Gwalior",\n  learn: "together",\n  build: (idea) => makeSomethingReal(idea),\n};\n\ntechForge.build(yourNextIdea);`;
  const featuredDomains = domains.slice(0, 6);
  const stackItems = copy(
    'home.tools.stack',
    techStack.join(', ')
  ).split(',').map((item) => item.trim()).filter(Boolean);

  useEffect(() => () => {
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
  }, []);

  const copyCode = async () => {
    setCopyError(false);
    try {
      await navigator.clipboard.writeText(codeSample);
      setCopied(true);
      if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <>
      <section id="features" className="home-section">
        <div className="home-container">
          <Reveal className="section-heading">
            <p className="eyebrow"><span /> TECHFORGE LEARNING AREAS</p>
            <h2>{copy('home.features.heading', 'Seven ways to start building')}</h2>
            <p className="section-intro">
              {copy(
                'home.features.description',
                'Choose a subject, work through practical exercises, and ask other students for help.'
              )}
            </p>
          </Reveal>

          <div className="feature-grid">
            {featuredDomains.map((domain, index) => {
              const Icon = featureIcons[index] ?? Palette;
              const content = featureCopy[domain.id] ?? {
                title: domain.name,
                description: domain.shortDesc,
              };
              return (
                <Reveal key={domain.id} className="feature-reveal">
                  <a className="feature-card" href={appPath('/domains')} aria-label={`Explore ${content.title}`}>
                    <div className="feature-card-top">
                      <span className="feature-icon"><Icon size={20} strokeWidth={1.7} /></span>
                      <span className="feature-code">{domain.code}</span>
                    </div>
                    <h3>{content.title}</h3>
                    <p>{content.description}</p>
                    <span className="feature-link">View learning domain <ArrowUpRight size={15} /></span>
                    <span className="feature-index">0{index + 1}</span>
                  </a>
                </Reveal>
              );
            })}
          </div>
          <div className="feature-more">
            <a className="text-link" href={appPath('/domains')}>View all {domains.length} domains <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="stack-section" aria-label="Technology interests">
        <div className="home-container stack-heading">
          <span className="eyebrow"><span /> TOOLS WE USE</span>
          <p>{copy('home.tools.description', 'The languages and tools change with each project.')}</p>
        </div>
        <div className="marquee-clip" aria-hidden="true">
          <div className="tech-marquee">
            {[...stackItems, ...stackItems].map((tech, index) => (
              <span className="tech-word" key={`${tech}-${index}`}>
                <i />{tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="home-section stats-section">
        <div className="home-container">
          <Reveal className="stats-layout">
            <div className="stats-copy">
              <p className="eyebrow"><span /> HOW TECHFORGE WORKS</p>
              <h2>{copy('home.about.heading', 'Learn with people who build')}</h2>
              <p>
                {copy(
                  'home.about.description',
                  'Join a project team, practise a skill, and review each other’s work. No prior experience is required.'
                )}
              </p>
              <a className="text-link" href={appPath('/about')}>About the club <ArrowRight size={16} /></a>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <strong><CountUp value={domains.length} /></strong>
                <span>learning domains</span>
              </div>
              <div className="stat-card">
                <strong><CountUp value={aboutData.pillars.length} /></strong>
                <span>shared principles</span>
              </div>
              <div className="stat-card stat-card-wide">
                <strong><CountUp value={1} /></strong>
                <span>MITS campus</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="code" className="home-section code-section">
        <div className="home-container code-layout">
          <Reveal className="code-copy">
            <p className="eyebrow"><span /> YOUR FIRST PROJECT</p>
            <h2>{copy('home.code.heading', 'Start with a small build')}</h2>
            <p>
              {copy(
                'home.code.description',
                'Clone a repository, make one change, and ask a teammate to review it.'
              )}
            </p>
            <a className="text-link" href={appPath('/projects')}>View projects <ArrowRight size={16} /></a>
          </Reveal>
          <Reveal className="code-window-wrap">
            <div className="code-window">
              <div className="code-titlebar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>first-build.ts</span>
                <button className="copy-button" type="button" onClick={copyCode} aria-label="Copy code example">
                  {copied ? <Check size={14} /> : <ArrowDownToLine size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre aria-label="Example TypeScript code"><code>
                <span className="code-purple">const</span> <span className="code-cyan">techForge</span> = {'{'}{'\n'}
                {'  '}<span className="code-cyan">home</span>: <span className="code-green">"MITS Gwalior"</span>,{'\n'}
                {'  '}<span className="code-cyan">learn</span>: <span className="code-green">"together"</span>,{'\n'}
                {'  '}<span className="code-cyan">build</span>: (idea) <span className="code-purple">=&gt;</span> <span className="code-yellow">makeSomethingReal</span>(idea),{'\n'}
                {'}'};{'\n\n'}
                <span className="code-cyan">techForge</span>.<span className="code-yellow">build</span>(<span className="code-pink">yourNextIdea</span>);
              </code></pre>
              {copyError && <p className="copy-feedback" role="status">Clipboard access is unavailable in this browser.</p>}
              <div className="code-status"><span><i /> READY TO BUILD</span><span>UTF-8&nbsp; · &nbsp;TS</span></div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="home-section final-cta">
        <Reveal className="home-container cta-card">
          <div className="cta-orb" aria-hidden="true" />
          <p className="eyebrow"><span /> MITS GWALIOR</p>
          <h2>{copy('home.cta.heading', 'Build your first project with us')}</h2>
          <p>{copy('home.cta.description', 'Join a student team and learn by shipping small projects.')}</p>
          <div className="cta-actions">
            <MagneticButton href={appPath('/join')} variant="primary">
              Join TechForge
            </MagneticButton>
            <MagneticButton href={appPath('/domains')} variant="secondary">
              Browse domains
            </MagneticButton>
          </div>
          <div className="icon-links" aria-label="Quick links">
            <a href="https://github.com/adityaahamana18/TechForge" target="_blank" rel="noopener noreferrer" aria-label="TechForge on GitHub">
              <Github size={17} />
            </a>
            <a href={appPath('/about')} aria-label="Read about TechForge"><BookOpen size={17} /></a>
            <a href="#live-terminal" aria-label="Jump to the live terminal"><Terminal size={17} /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
