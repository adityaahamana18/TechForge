import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Binary,
  BrainCircuit,
  CheckCircle2,
  CloudCog,
  Globe,
  PenTool,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import type { DomainItem } from '../data/clubData';
import { cardReveal, fadeInUp, FORGE_EASE, staggerContainer, viewportConfig } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { useSiteContent } from '../lib/SiteContentContext';
import { appPath } from '../lib/sitePaths';
import { cn } from '../lib/utils';

const domainIcons = new Map<string, typeof Globe>([
  ['web', Globe],
  ['aiml', BrainCircuit],
  ['app', Smartphone],
  ['cp', Binary],
  ['security', ShieldCheck],
  ['cloud', CloudCog],
  ['design', PenTool],
]);

const accentMap = {
  blue: {
    badge: 'border-blue-400/30 bg-blue-500/10 text-blue-300',
    glow: 'rgba(18, 189, 104, 0.18)',
    ring: 'hover:border-blue-400/45',
    icon: 'text-blue-300',
  },
  violet: {
    badge: 'border-violet-400/30 bg-violet-500/10 text-violet-300',
    glow: 'rgba(211, 168, 94, 0.14)',
    ring: 'hover:border-violet-400/45',
    icon: 'text-violet-300',
  },
  cyan: {
    badge: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
    glow: 'rgba(56, 232, 154, 0.14)',
    ring: 'hover:border-cyan-400/45',
    icon: 'text-cyan-300',
  },
};

export function DomainsSection() {
  const { copy, domains } = useSiteContent();
  const [selectedDomain, setSelectedDomain] = useState<DomainItem | null>(null);
  useModalBehavior(Boolean(selectedDomain), () => setSelectedDomain(null));

  return (
    <section
      id="domains"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-96 w-[640px] -translate-x-1/2 forge-glow-hero-violet"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-emerald-300"
            >
              <span className="h-px w-6 bg-emerald-400/70" />
              Explore
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              {copy('domains.heading', 'Find your area.')}
            </motion.h2>
          </div>

          <motion.p
            variants={fadeInUp}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {copy(
              'domains.description',
              'Pick an area that interests you to see what you can learn and which tools you might use.'
            )}
          </motion.p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3"
        >
          {domains.map((domain, index) => {
            const Icon = domainIcons.get(domain.id) ?? Globe;
            const palette = accentMap[domain.accent];
            const isSeventh = index === 6;

            return (
              <motion.button
                key={domain.id}
                type="button"
                variants={cardReveal}
                onClick={() => setSelectedDomain(domain)}
                onMouseMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
                }}
                data-cursor="OPEN"
                className={cn(
                  'forge-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border p-6 text-left transition-all duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-emerald-400',
                  palette.ring,
                  isSeventh && 'sm:col-span-2 lg:col-span-3 lg:flex-row lg:items-center lg:gap-8'
                )}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), ${palette.glow}, transparent 65%)`,
                  }}
                />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />

                <div className={cn('relative z-10', isSeventh && 'lg:max-w-xl')}>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className={cn(
                        'inline-flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105',
                        palette.badge
                      )}
                    >
                      <Icon className={cn('h-5 w-5', palette.icon)} />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">
                      Explore
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-semibold text-white transition-colors group-hover:text-cyan-100">
                    {domain.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                    {domain.shortDesc}
                  </p>
                </div>

                <div
                  className={cn(
                    'relative z-10 mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.06] pt-4',
                    isSeventh && 'lg:mt-0 lg:min-w-[320px] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
                  )}
                >
                  <div className="flex flex-wrap gap-1.5">
                    {domain.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-blue-300 transition-colors group-hover:text-cyan-300">
                    <span>Explore</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedDomain && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDomain(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="domain-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: FORGE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="forge-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedDomain(null)}
                aria-label="Close domain details"
                className="absolute top-5 right-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.22em] text-emerald-300">
                About this area
              </span>
              <h3
                id="domain-modal-title"
                className="mt-2 pr-10 font-display text-2xl font-bold text-white sm:text-3xl"
              >
                {selectedDomain.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedDomain.overview}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                    Focus Areas
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedDomain.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-start gap-2.5 text-sm text-slate-200"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                    Core Tooling &amp; Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {selectedDomain.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-blue-400/25 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-blue-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <h4 className="mt-5 font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                    What Members Ship
                  </h4>
                  <p className="mt-2 text-sm text-slate-300">
                    {selectedDomain.deliverables}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedDomain(null)}
                  className="rounded-full border border-white/15 px-5 py-2 text-xs font-medium uppercase tracking-wider text-slate-300 hover:bg-white/5 hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <a
                  href={appPath('/join')}
                  onClick={() => setSelectedDomain(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white hover:brightness-110"
                >
                  <span>Join This Domain</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
