import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Circle, Terminal } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { SystemMonitor } from '../components/AmbientBackground';
import { heroData } from '../data/clubData';
import { FORGE_EASE } from '../lib/animations';
import { useSiteContent } from '../lib/SiteContentContext';

const terminalRuns = [
  { command: 'git status --short', output: 'src/  public/  package.json' },
  { command: 'npm run dev', output: 'VITE ready · localhost:5173' },
  { command: 'git log -1 --oneline', output: 'main · latest project update' },
];

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const { copy } = useSiteContent();
  const reduced = useReducedMotion();
  const [commandIndex, setCommandIndex] = useState(0);
  const headlineLines = [
    copy('home.hero.line_1', heroData.headlineLines[0]),
    copy('home.hero.line_2', heroData.headlineLines[1]),
  ];
  const highlightedWord = copy('home.hero.highlight', heroData.highlightedWord);

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setCommandIndex((index) => (index + 1) % terminalRuns.length);
    }, 2900);
    return () => window.clearInterval(timer);
  }, [reduced]);

  const renderHeadlineLine = (line: string) => {
    const keyword = highlightedWord;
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
          <div className="hero-eyebrow">
            <span className="status-dot" />
            {copy('home.hero.eyebrow', heroData.eyebrow)}
          </div>
          <h1 className="hero-title">
            {headlineLines.map((line) => (
              <span key={line}>
                {renderHeadlineLine(line)}
              </span>
            ))}
          </h1>
          <p className="hero-description">
            {copy('home.hero.description', heroData.supportingText)}
          </p>

          <div className="hero-actions">
            <MagneticButton
              href={copy('home.hero.primary_href', heroData.primaryCta.href)}
              variant="primary"
            >
              {copy('home.hero.primary_label', heroData.primaryCta.label)}<ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton
              href={copy('home.hero.secondary_href', heroData.secondaryCta.href)}
              variant="secondary"
            >
              {copy('home.hero.secondary_label', heroData.secondaryCta.label)}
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
