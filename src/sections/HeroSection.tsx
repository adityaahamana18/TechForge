import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { heroData } from '../data/clubData';
import { FORGE_EASE, heroLineReveal } from '../lib/animations';

interface HeroSectionProps {
  ready: boolean;
}

export function HeroSection({ ready }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const renderHeadlineLine = (line: string) => {
    const keyword = heroData.highlightedWord;
    if (!line.includes(keyword)) return line;
    const parts = line.split(keyword);
    return (
      <>
        {parts[0]}
        <span className="bg-gradient-to-r from-emerald-300 via-emerald-400 to-amber-300 bg-clip-text text-transparent">
          {keyword}
        </span>
        {parts[1]}
      </>
    );
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-14 sm:pt-28 sm:pb-18 lg:pt-24 lg:pb-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 forge-grid-bg forge-grid-masked opacity-45"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 forge-glow-hero-blue"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-[440px] w-[440px] forge-glow-hero-violet"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090b09] to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          style={reduced ? undefined : { y: textY }}
          className="max-w-5xl"
        >
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: FORGE_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 border-l-2 border-emerald-500/70 bg-emerald-950/25 px-3.5 py-1.5"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-emerald-200">
              {heroData.eyebrow}
            </span>
          </motion.div>

          <h1 className="font-display text-[2.5rem] font-semibold leading-[0.98] tracking-[-0.01em] text-white sm:text-6xl md:text-7xl xl:text-8xl">
            {heroData.headlineLines.map((line, index) => (
              <span key={line} className="block overflow-hidden py-0.5">
                <motion.span
                  className="block"
                  variants={heroLineReveal}
                  initial={reduced ? 'visible' : 'hidden'}
                  animate={ready ? 'visible' : 'hidden'}
                  transition={{
                    duration: 0.72,
                    delay: index * 0.08,
                    ease: FORGE_EASE,
                  }}
                >
                  {renderHeadlineLine(line)}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.24, ease: FORGE_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            {heroData.supportingText}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.6, delay: 0.32, ease: FORGE_EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4"
          >
            <MagneticButton href={heroData.primaryCta.href} variant="primary">
              <span>{heroData.primaryCta.label}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton href={heroData.secondaryCta.href} variant="secondary">
              <Sparkles className="h-4 w-4 text-cyan-300" />
              <span>{heroData.secondaryCta.label}</span>
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.65, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-2.5 border-t border-white/[0.08] pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-300"
          >
            <div className="flex items-center gap-2">
              <Terminal className="h-3.5 w-3.5 text-blue-400" />
              <span>7 Engineering Domains</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              <span>Student-Led Collective</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span>26.2313° N · 78.2054° E</span>
            </div>
          </motion.div>
        </motion.div>

      </div>

      <motion.a
        href="/about"
        aria-label="Scroll to About TechForge"
        initial={{ opacity: 0, y: 8 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition-colors hover:text-white lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-emerald-400/60">
          <motion.span
            animate={reduced ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-emerald-400"
          />
        </span>
        <ArrowDown className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
      </motion.a>
    </section>
  );
}
