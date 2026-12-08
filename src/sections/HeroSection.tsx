import { lazy, Suspense, useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight, Sparkles, Terminal } from 'lucide-react';
import { MagneticButton } from '../components/MagneticButton';
import { heroData } from '../data/clubData';
import { FORGE_EASE, heroLineReveal } from '../lib/animations';

const HeroForgeCanvas = lazy(() => import('../components/HeroForgeCanvas'));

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

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  const renderHeadlineLine = (line: string) => {
    const keyword = heroData.highlightedWord;
    if (!line.includes(keyword)) return line;
    const parts = line.split(keyword);
    return (
      <>
        {parts[0]}
        <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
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
      {/* Crisp architectural grid with masked edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 forge-grid-bg forge-grid-masked opacity-60"
      />

      {/* Lightweight radial directional lighting (zero GPU blur filter) */}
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
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#07080d] to-transparent"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        <motion.div
          style={reduced ? undefined : { y: textY }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: FORGE_EASE }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-blue-400/25 bg-blue-500/[0.08] px-3.5 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-cyan-200">
              {heroData.eyebrow}
            </span>
          </motion.div>

          <h1 className="font-display text-[2.2rem] font-bold leading-[1.06] tracking-[-0.03em] text-white sm:text-5xl md:text-[3.4rem] xl:text-[4.25rem]">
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

        <motion.div
          style={reduced ? undefined : { y: visualY }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.75, delay: 0.16, ease: FORGE_EASE }}
          className="relative lg:col-span-5"
        >
          <div
            data-cursor="FORGE"
            className="relative mx-auto aspect-square w-full max-w-[340px] rounded-3xl border border-white/[0.09] bg-gradient-to-b from-[#0e1220] to-[#07080d] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.6)] sm:max-w-[410px] lg:max-w-[460px]"
          >
            <span className="pointer-events-none absolute top-3 left-3 h-4 w-4 border-t border-l border-cyan-400/50" />
            <span className="pointer-events-none absolute top-3 right-3 h-4 w-4 border-t border-r border-blue-400/50" />
            <span className="pointer-events-none absolute bottom-3 left-3 h-4 w-4 border-b border-l border-violet-400/50" />
            <span className="pointer-events-none absolute bottom-3 right-3 h-4 w-4 border-b border-r border-cyan-400/50" />

            <div className="pointer-events-none absolute top-4 right-5 left-5 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              <span>FORGE // CORE_MESH</span>
              <span className="text-cyan-300">INTERACTIVE 3D</span>
            </div>

            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-slate-400">
                  Initializing Mesh...
                </div>
              }
            >
              <HeroForgeCanvas />
            </Suspense>

            <div className="pointer-events-none absolute right-5 bottom-4 left-5 flex items-center justify-between border-t border-white/[0.06] pt-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400">
              <span>NODE_TOPOLOGY: ACTIVE</span>
              <span className="text-blue-300">CURSOR REACTIVE</span>
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to About TechForge"
        initial={{ opacity: 0, y: 8 }}
        animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="group absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition-colors hover:text-white lg:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1 group-hover:border-blue-400/60">
          <motion.span
            animate={reduced ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-cyan-400"
          />
        </span>
        <ArrowDown className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
      </motion.a>
    </section>
  );
}
