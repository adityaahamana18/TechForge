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
import { aboutData, domainsData } from '../data/clubData';
import { MagneticButton } from '../components/MagneticButton';

const featureIcons = [Code2, BrainCircuit, Smartphone, Terminal, ShieldCheck, Cloud];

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
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const copyTimer = useRef<number | null>(null);
  const codeSample = `const techForge = {\n  home: "MITS Gwalior",\n  learn: "together",\n  build: (idea) => makeSomethingReal(idea),\n};\n\ntechForge.build(yourNextIdea);`;
  const domains = domainsData.slice(0, 6);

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
            <p className="eyebrow"><span /> THE FORGE, IN SIX PARTS</p>
            <h2>Find your next <span>rabbit hole.</span></h2>
            <p className="section-intro">
              Start with a question. Pick a domain. Learn by making things with people who are figuring it out, too.
            </p>
          </Reveal>

          <div className="feature-grid">
            {domains.map((domain, index) => {
              const Icon = featureIcons[index] ?? Palette;
              return (
                <Reveal key={domain.id} className="feature-reveal" >
                  <a className="feature-card" href="/domains" aria-label={`Explore ${domain.name}`}>
                    <div className="feature-card-top">
                      <span className="feature-icon"><Icon size={20} strokeWidth={1.7} /></span>
                      <span className="feature-code">{domain.code}</span>
                    </div>
                    <h3>{domain.name}</h3>
                    <p>{domain.shortDesc}</p>
                    <span className="feature-link">Explore domain <ArrowUpRight size={15} /></span>
                    <span className="feature-index">0{index + 1}</span>
                  </a>
                </Reveal>
              );
            })}
          </div>
          <div className="feature-more">
            <a className="text-link" href="/domains">All {domainsData.length} learning domains <ArrowRight size={16} /></a>
          </div>
        </div>
      </section>

      <section className="stack-section" aria-label="Technology interests">
        <div className="home-container stack-heading">
          <span className="eyebrow"><span /> TOOLS ARE JUST THE START</span>
          <p>Explore the ecosystem, one build at a time.</p>
        </div>
        <div className="marquee-clip" aria-hidden="true">
          <div className="tech-marquee">
            {[...techStack, ...techStack].map((tech, index) => (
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
              <p className="eyebrow"><span /> BUILT AROUND PEOPLE</p>
              <h2>Curiosity is the <span>only prerequisite.</span></h2>
              <p>
                {aboutData.storyBody} No gatekeeping, no need to have it all figured out. Just show up ready to learn.
              </p>
              <a className="text-link" href="/about">Get to know TechForge <ArrowRight size={16} /></a>
            </div>
            <div className="stats-grid">
              <div className="stat-card">
                <strong><CountUp value={domainsData.length} /></strong>
                <span>ways to explore tech</span>
              </div>
              <div className="stat-card">
                <strong><CountUp value={aboutData.pillars.length} /></strong>
                <span>ideas at our core</span>
              </div>
              <div className="stat-card stat-card-wide">
                <strong><CountUp value={1} /></strong>
                <span>campus, many possibilities</span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="code" className="home-section code-section">
        <div className="home-container code-layout">
          <Reveal className="code-copy">
            <p className="eyebrow"><span /> NO EXPERIENCE REQUIRED</p>
            <h2>Start small.<br /><span>Ship something.</span></h2>
            <p>
              Your first project doesn’t need to change the world. It just needs to get you curious about the next one.
            </p>
            <a className="text-link" href="/projects">See what we’re exploring <ArrowRight size={16} /></a>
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
          <p className="eyebrow"><span /> YOUR NEXT IDEA STARTS HERE</p>
          <h2>Make room for <span>what’s next.</span></h2>
          <p>Come curious. Leave with something you made together.</p>
          <div className="cta-actions">
            <MagneticButton href="/join" variant="primary">
              Join the community <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href="/domains" variant="secondary">
              Explore domains
            </MagneticButton>
          </div>
          <div className="icon-links" aria-label="Quick links">
            <a href="https://github.com/adityaahamana18/TechForge" target="_blank" rel="noopener noreferrer" aria-label="TechForge on GitHub">
              <Github size={17} />
            </a>
            <a href="/about" aria-label="Read about TechForge"><BookOpen size={17} /></a>
            <a href="#live-terminal" aria-label="Jump to the live terminal"><Terminal size={17} /></a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
