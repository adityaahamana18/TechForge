import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Circle, Terminal } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SystemMonitor } from '../components/AmbientBackground';
import { heroData } from '../data/clubData';
import { FORGE_EASE } from '../lib/animations';

const taglines = [
  'Learn by building, not just watching.',
  'Your ideas belong in the real world.',
  'Make something meaningful, together.',
];

const terminalRuns = [
  { command: 'git status --short', output: 'ideas/  projects/  community/' },
  { command: 'npm run build', output: '✓ Build ready. What will you make?' },
  { command: 'forge --start something-new', output: '✓ Workspace created. Let’s build.' },
];

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const reduced = useReducedMotion();
  const [commandIndex, setCommandIndex] = useState(0);
  const [typedTagline, setTypedTagline] = useState('');

  useEffect(() => {
    if (reduced) {
      setTypedTagline(taglines[0]);
      return;
    }

    let index = 0;
    let character = 0;
    let deleting = false;
    let timer = 0;
    const type = () => {
      const current = taglines[index];
      character += deleting ? -1 : 1;
      setTypedTagline(current.slice(0, character));
      if (!deleting && character === current.length) {
        deleting = true;
        timer = window.setTimeout(type, 1700);
        return;
      }
      if (deleting && character === 0) {
        deleting = false;
        index = (index + 1) % taglines.length;
      }
      timer = window.setTimeout(type, deleting ? 24 : 46);
    };
    timer = window.setTimeout(type, 900);
    return () => window.clearTimeout(timer);
  }, [reduced]);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCommandIndex((index) => (index + 1) % terminalRuns.length);
    }, 2900);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const renderHeadlineLine = (line: string) => {
    const keyword = heroData.highlightedWord;
    if (!line.includes(keyword)) return line;
    const parts = line.split(keyword);
    return (
      <>
        {parts[0]}
        <span className="hero-highlight">{keyword}</span>
        {parts[1]}
      </>
    );
  };

  const currentRun = terminalRuns[commandIndex];

  return (
    <section id="home" className="hero-section">
      <div className="hero-layout">
        <motion.div
          initial={false}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.65, ease: FORGE_EASE }}
          className="hero-copy"
        >
          <div className="hero-eyebrow"><span className="status-dot" />{heroData.eyebrow}</div>
          <h1 className="hero-title">
            {heroData.headlineLines.map((line, index) => (
              <span className={index === 2 ? 'hero-title-accent' : ''} key={line}>
                {renderHeadlineLine(line)}
              </span>
            ))}
          </h1>
          <div className="hero-tagline" aria-live="polite">
            <span className="tagline-prompt">&gt;_</span>
            <span>{typedTagline}</span>
            {!reduced && <i aria-hidden="true" />}
          </div>
          <p className="hero-description">{heroData.supportingText}</p>

          <div className="hero-actions">
            <MagneticButton href={heroData.primaryCta.href} variant="primary">
              {heroData.primaryCta.label}<ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton href={heroData.secondaryCta.href} variant="secondary">
              {heroData.secondaryCta.label}<ArrowUpRight size={15} />
            </MagneticButton>
          </div>

          <div className="hero-proof">
            <span><Circle size={7} fill="currentColor" /> 7 LEARNING DOMAINS</span>
            <span>STUDENT-LED AT MITS GWALIOR</span>
          </div>
        </motion.div>

        <div className="hero-right">
          <motion.div
            id="live-terminal"
            initial={false}
            animate={ready ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: 22, rotate: 1.5 }}
            transition={{ duration: 0.75, delay: 0.13, ease: FORGE_EASE }}
            className="hero-terminal"
            aria-label="Live terminal demo"
          >
            <div className="terminal-topbar">
              <div className="window-dots"><i /><i /><i /></div>
              <span><Terminal size={13} /> forge_terminal</span>
              <span className="terminal-live">LIVE</span>
            </div>
            <div className="terminal-body">
              <div className="terminal-path">~/techforge <span>main</span></div>
              <p className="terminal-command"><b>$</b> {currentRun.command}<i aria-hidden="true" /></p>
              <p className="terminal-output">{currentRun.output}</p>
              <p className="terminal-command terminal-secondary"><b>$</b> _<span className="terminal-blink" /></p>
              <div className="terminal-bottom"><span>26.2313° N · 78.2054° E</span><span>UTF-8</span></div>
            </div>
          </motion.div>
          <SystemMonitor />
        </div>
      </div>

      <a className="hero-scroll" href="#features" aria-label="Scroll to explore TechForge">
        <span>SCROLL TO EXPLORE</span><ArrowDown size={14} />
      </a>
    </section>
  );
}
