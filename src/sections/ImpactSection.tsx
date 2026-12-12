import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Milestone, TrendingUp } from 'lucide-react';
import { fadeInUp, staggerContainer, viewportConfig } from '../lib/animations';
import { useSiteContent } from '../lib/SiteContentContext';

interface AnimatedCounterProps {
  value: number | null;
  suffix?: string;
  placeholderLabel: string;
}

function AnimatedCounter({
  value,
  suffix = '',
  placeholderLabel,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState<number>(0);

  useEffect(() => {
    if (typeof value !== 'number') return;
    if (reduced) {
      setDisplay(value);
      return;
    }
    if (!inView) return;

    const duration = 1100;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, reduced, value]);

  if (typeof value !== 'number') {
    return (
      <div ref={ref} className="mt-3">
        <span className="inline-flex items-center rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1 font-mono text-sm font-medium tracking-wider text-cyan-300">
          {placeholderLabel}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl"
    >
      {display}
      <span className="text-cyan-300">
        {suffix}
      </span>
    </div>
  );
}

export function ImpactSection() {
  const { copy, metrics, milestones } = useSiteContent();
  const timelineRef = useRef<HTMLDivElement>(null);
  const publishedMetrics = metrics;
  const publishedMilestones = milestones.filter((item) => !item.isPlaceholder);

  const scrollTimeline = (dir: 'left' | 'right') => {
    if (!timelineRef.current) return;
    timelineRef.current.scrollBy({
      left: dir === 'left' ? -340 : 340,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="impact"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-3xl">
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-emerald-300"
            >
              <span className="h-px w-6 bg-emerald-400/70" />
              Our progress
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              {copy('impact.heading', 'One step at a time.')}
            </motion.h2>
          </div>

          <motion.p
            variants={fadeInUp}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {copy(
              'impact.description',
              'We’ll share club stats and milestones here as they are confirmed.'
            )}
          </motion.p>
        </motion.div>

        {publishedMetrics.length > 0 ? (
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportConfig}
            className="forge-card mt-12 overflow-hidden rounded-3xl border"
          >
            <div className="grid grid-cols-1 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-5">
              {publishedMetrics.map((metric) => (
                <div
                  key={metric.id}
                  className="flex flex-col justify-between p-6 transition-colors hover:bg-white/[0.02]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
                      {metric.label}
                    </span>
                    <TrendingUp className="h-4 w-4 shrink-0 text-emerald-400/75" />
                  </div>

                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    placeholderLabel={metric.placeholderLabel}
                  />

                  <p className="mt-4 text-xs leading-relaxed text-slate-400">
                    {metric.caption}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          <p role="status" className="forge-card mt-12 rounded-xl border px-5 py-4 text-sm text-slate-300">
            Club stats will be added here when the numbers are confirmed.
          </p>
        )}

        {publishedMilestones.length > 0 && (
          <div className="forge-card mt-10 rounded-3xl border p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/10 text-amber-300">
                  <Milestone className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Recent highlights
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                    Club activities
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollTimeline('left')}
                  aria-label="Scroll timeline left"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-300 hover:border-emerald-400/50 hover:text-white"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollTimeline('right')}
                  aria-label="Scroll timeline right"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-300 hover:border-emerald-400/50 hover:text-white"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={timelineRef}
              className="no-scrollbar relative mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2"
            >
              {publishedMilestones.map((item, idx) => (
                <div
                  key={item.id}
                  className="forge-card relative w-[82vw] max-w-[320px] shrink-0 snap-start rounded-2xl border p-5 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-300">
                      {item.cycle}
                    </span>
                    <span className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                      {item.tag}
                    </span>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="h-px flex-1 bg-gradient-to-r from-emerald-500/50 to-transparent" />
                    <span className="font-mono text-[11px] text-slate-400">
                      0{idx + 1}
                    </span>
                  </div>

                  <h4 className="mt-4 font-display text-base font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
