import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { eventsData, type ClubEvent, type EventCategory } from '../data/clubData';
import { cardReveal, fadeInUp, FORGE_EASE, staggerContainer, viewportConfig } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { toClubEvent } from '../lib/contentAdapters';
import { supabase } from '../lib/supabase';
import { useSiteContent } from '../lib/SiteContentContext';
import { appPath } from '../lib/sitePaths';
import { cn } from '../lib/utils';

type FilterTab = 'All' | 'Upcoming' | 'Past' | EventCategory;

const filterTabs: FilterTab[] = [
  'All',
  'Upcoming',
  'Past',
  'Hackathon',
  'Workshop',
  'Competition',
  'Community Session',
];

const bannerGradients: Record<ClubEvent['bannerTone'], string> = {
  blue: 'from-emerald-900/40 via-emerald-950/20 to-[#111411]',
  violet: 'from-amber-900/35 via-amber-950/15 to-[#111411]',
  cyan: 'from-emerald-800/35 via-emerald-950/20 to-[#111411]',
  indigo: 'from-amber-900/25 via-emerald-950/20 to-[#111411]',
};

export function EventsSection() {
  const { copy } = useSiteContent();
  const [events, setEvents] = useState(eventsData);
  const [loadError, setLoadError] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');
  const [selectedEvent, setSelectedEvent] = useState<ClubEvent | null>(null);
  const railRef = useRef<HTMLDivElement>(null);

  useModalBehavior(Boolean(selectedEvent), () => setSelectedEvent(null));

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;

    const loadEvents = async () => {
      try {
        const { data, error } = await client
          .from('events')
          .select('*')
          .eq('is_published', true)
          .order('sort_order');

        if (!active) return;
        if (error) {
          setEvents([]);
          setLoadError(`Unable to load events from Supabase: ${error.message}`);
          return;
        }

        setEvents((data ?? []).map(toClubEvent));
      } catch (error) {
        if (!active) return;
        setEvents([]);
        setLoadError(
          error instanceof Error
            ? `Unable to reach Supabase: ${error.message}`
            : 'Unable to reach Supabase while loading events.'
        );
      }
    };

    void loadEvents();
    return () => {
      active = false;
    };
  }, []);

  const publishedEvents = events.filter((event) => !event.isPlaceholder);
  const filteredEvents = publishedEvents.filter((event) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Upcoming') return event.status === 'upcoming';
    if (activeFilter === 'Past') return event.status === 'past';
    return event.category === activeFilter;
  });

  const scrollRail = (dir: 'left' | 'right') => {
    if (!railRef.current) return;
    const offset = dir === 'left' ? -380 : 380;
    railRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  return (
    <section
      id="events"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-amber-300"
            >
              <span className="h-px w-6 bg-amber-400/70" />
              Events
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              {copy('events.heading', 'Meet, learn and build together.')}
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              {copy(
                'events.description',
                'Workshops, meetups and other club events will be listed here once dates are confirmed.'
              )}
            </motion.p>
          </div>

          {publishedEvents.length > 0 && (
            <motion.div variants={fadeInUp} className="hidden items-center gap-2.5 lg:flex">
            <button
              type="button"
              onClick={() => scrollRail('left')}
              aria-label="Scroll events left"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRail('right')}
              aria-label="Scroll events right"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            </motion.div>
          )}
        </motion.div>

        {publishedEvents.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
            const active = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  'relative cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:text-white'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="events-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-blue-400/45 bg-blue-500/20"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
            })}
          </div>
        )}

        <div
          ref={railRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {!loadError && filteredEvents.length === 0 && (
            <p role="status" className="forge-card rounded-xl border px-5 py-4 text-sm text-slate-300">
              {publishedEvents.length === 0
                ? 'No confirmed events yet. Check back when the next date is announced.'
                : 'No events match this filter.'}
            </p>
          )}
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.article
                key={event.id}
                layout
                variants={cardReveal}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.96 }}
                className="forge-card group relative flex w-[84vw] max-w-[380px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border transition-all duration-300 sm:w-[370px]"
              >
                <div
                  className={cn(
                    'relative h-40 overflow-hidden border-b border-white/[0.08] bg-gradient-to-br p-5',
                    bannerGradients[event.bannerTone]
                  )}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 forge-grid-bg opacity-50 transition-transform duration-500 group-hover:scale-105"
                  />
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 140"
                    className="pointer-events-none absolute right-0 bottom-0 h-32 w-52 opacity-30 transition-transform duration-500 group-hover:translate-x-1"
                  >
                    <circle
                      cx="240"
                      cy="95"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-cyan-300"
                    />
                    <circle
                      cx="240"
                      cy="95"
                      r="78"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray="4 6"
                      strokeWidth="1"
                      className="text-blue-400"
                    />
                    <path
                      d="M140 120 L240 20 L310 90"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      className="text-violet-300"
                    />
                  </svg>

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#090b09]/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-cyan-200">
                      {event.category}
                    </span>
                    <span
                      className={cn(
                        'rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider',
                        event.status === 'upcoming'
                          ? 'border border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                          : 'border border-slate-400/25 bg-slate-500/15 text-slate-300'
                      )}
                    >
                      {event.status}
                    </span>
                  </div>

                  {event.isPlaceholder && (
                    <div className="relative z-10 mt-12 inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-[#090b09]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-300">
                      <Clock className="h-3 w-3 text-cyan-300" />
                      <span>Schedule Pending</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      <span>{event.date}</span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white group-hover:text-cyan-100">
                      {event.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {event.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
                    <span className="inline-flex min-w-0 items-center gap-1.5 font-mono text-[11px] text-slate-400">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-violet-400" />
                      <span className="truncate">{event.venue}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => setSelectedEvent(event)}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 font-mono text-[11px] font-medium text-blue-200 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                    >
                      <span>{event.status === 'upcoming' ? 'Details' : 'Archive'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedEvent(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: FORGE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="forge-card relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                aria-label="Close event dialog"
                className="absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                {selectedEvent.category} • {selectedEvent.status}
              </span>
              <h3
                id="event-modal-title"
                className="mt-2 pr-8 font-display text-2xl font-bold text-white"
              >
                {selectedEvent.title}
              </h3>

              <div className="mt-4 space-y-2 rounded-2xl border border-white/10 bg-white/[0.03] p-4 font-mono text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-400" />
                  <span>{selectedEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-violet-400" />
                  <span>{selectedEvent.venue}</span>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {selectedEvent.description}
              </p>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="cursor-pointer rounded-full border border-white/15 px-5 py-2 text-xs font-medium uppercase tracking-wider text-slate-300 hover:bg-white/5 hover:text-white"
                >
                  Close
                </button>
                {selectedEvent.registrationUrl ? (
                  <a
                    href={selectedEvent.registrationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white"
                  >
                    <span>Open Registration</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <a
                    href={appPath('/join')}
                    onClick={() => setSelectedEvent(null)}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white"
                  >
                    <span>Join Community for Updates</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>

            {loadError && (
              <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">
                {loadError}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
