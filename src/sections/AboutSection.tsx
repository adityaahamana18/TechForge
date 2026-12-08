import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Compass, Cpu, GitBranch, Layers, Target } from 'lucide-react';
import { aboutData } from '../data/clubData';
import { fadeInUp, staggerContainer, viewportConfig } from '../lib/animations';

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [18, -18]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-96 w-96 forge-glow-hero-blue"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="max-w-3xl"
        >
          <motion.span
            variants={fadeInUp}
            className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-cyan-300"
          >
            <span className="h-px w-6 bg-cyan-400/70" />
            {aboutData.eyebrow}
          </motion.span>

          <motion.h2
            variants={fadeInUp}
            className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
          >
            {aboutData.heading}
          </motion.h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-col justify-between gap-8 lg:col-span-6"
          >
            <div className="space-y-5">
              <motion.p
                variants={fadeInUp}
                className="text-lg font-medium leading-relaxed text-slate-100 sm:text-xl"
              >
                {aboutData.storyLead}
              </motion.p>
              <motion.p
                variants={fadeInUp}
                className="text-base leading-relaxed text-slate-300"
              >
                {aboutData.storyBody}
              </motion.p>
            </div>

            <motion.div
              variants={fadeInUp}
              style={reduced ? undefined : { y: parallaxY }}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e18] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 forge-dot-bg opacity-40"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-blue-300">
                    SYSTEM // BUILD_CYCLE
                  </span>
                  <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan-200">
                    PEER_DRIVEN
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    { step: '01', label: 'Ideate', icon: Compass },
                    { step: '02', label: 'Architect', icon: Layers },
                    { step: '03', label: 'Build', icon: Cpu },
                    { step: '04', label: 'Ship', icon: GitBranch },
                  ].map((stage) => {
                    const Icon = stage.icon;
                    return (
                      <div
                        key={stage.step}
                        className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-3 transition-colors hover:border-blue-400/35 hover:bg-blue-500/[0.06]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-400">
                            {stage.step}
                          </span>
                          <Icon className="h-3.5 w-3.5 text-cyan-300 transition-transform duration-300 group-hover:scale-110" />
                        </div>
                        <p className="mt-2.5 font-display text-sm font-semibold text-white">
                          {stage.label}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="flex flex-col gap-7 lg:col-span-6"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <motion.article
                variants={fadeInUp}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-colors duration-300 hover:border-blue-400/35"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {aboutData.mission.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {aboutData.mission.description}
                </p>
              </motion.article>

              <motion.article
                variants={fadeInUp}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-6 transition-colors duration-300 hover:border-violet-400/35"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/10 text-violet-300">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {aboutData.vision.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {aboutData.vision.description}
                </p>
              </motion.article>
            </div>

            {/* Editorial horizontal-rule list for distinct visual rhythm */}
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {aboutData.pillars.map((pillar) => (
                <motion.div
                  key={pillar.code}
                  variants={fadeInUp}
                  className="group flex items-start gap-4 py-5 transition-colors"
                >
                  <span className="mt-0.5 shrink-0 font-mono text-xs font-medium text-cyan-300">
                    {pillar.code}
                  </span>
                  <div>
                    <h4 className="font-display text-base font-semibold text-white transition-colors group-hover:text-cyan-200">
                      {pillar.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {pillar.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
