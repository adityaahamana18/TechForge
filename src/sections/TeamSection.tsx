import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Github, Linkedin, UserCheck } from 'lucide-react';
import { teamData, type TeamCategory } from '../data/clubData';
import { cardReveal, fadeInUp, staggerContainer, viewportConfig } from '../lib/animations';
import { toTeamMember } from '../lib/contentAdapters';
import { supabase } from '../lib/supabase';
import { useSiteContent } from '../lib/SiteContentContext';
import { cn } from '../lib/utils';

type TeamFilter = 'All' | TeamCategory;

const teamCategories: TeamFilter[] = [
  'All',
  'Faculty Coordinator',
  'Club Leadership',
  'Technical Leads',
  'Domain Leads',
  'Core Team',
];

const teamSections: { category: TeamCategory; title: string }[] = [
  { category: 'Faculty Coordinator', title: 'Faculty Coordinator' },
  { category: 'Core Team', title: 'Core Developers' },
  { category: 'Club Leadership', title: 'Club Leadership' },
  { category: 'Technical Leads', title: 'Technical Leads' },
  { category: 'Domain Leads', title: 'Domain Leads' },
];

export function TeamSection() {
  const { copy } = useSiteContent();
  const [team, setTeam] = useState(teamData);
  const [loadError, setLoadError] = useState('');
  const [activeCategory, setActiveCategory] = useState<TeamFilter>('All');

  const publishedMembers = team.filter((member) => !member.isPlaceholder);
  const members =
    activeCategory === 'All'
      ? publishedMembers
      : publishedMembers.filter((member) => member.category === activeCategory);
  const memberGroups = teamSections
    .filter((section) => activeCategory === 'All' || section.category === activeCategory)
    .map((section) => ({
      ...section,
      members: members.filter((member) => member.category === section.category),
    }))
    .filter((section) => section.members.length > 0);

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;

    const loadTeam = async () => {
      try {
        const { data, error } = await client
          .from('team_members')
          .select('*')
          .eq('is_published', true)
          .order('sort_order');

        if (!active) return;
        if (error) {
          setTeam([]);
          setLoadError(`Unable to load team members from Supabase: ${error.message}`);
          return;
        }

        setTeam((data ?? []).map(toTeamMember));
      } catch (error) {
        if (!active) return;
        setTeam([]);
        setLoadError(
          error instanceof Error
            ? `Unable to reach Supabase: ${error.message}`
            : 'Unable to reach Supabase while loading team members.'
        );
      }
    };

    void loadTeam();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 forge-glow-hero-violet"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-emerald-300"
            >
              <span className="h-px w-6 bg-emerald-400/70" />
              {copy('team.eyebrow', 'The team')}
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              {copy('team.heading', 'Meet the people behind TechForge.')}
            </motion.h2>
          </div>

          <motion.p
            variants={fadeInUp}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {copy(
              'team.description',
              'We’ll introduce our coordinators and team members here when their profiles are ready.'
            )}
          </motion.p>
        </motion.div>

        {loadError && (
          <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {loadError}
          </p>
        )}

        {publishedMembers.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {teamCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  'relative cursor-pointer rounded-full px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors',
                  active
                    ? 'text-white'
                    : 'border border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/25 hover:text-white'
                )}
              >
                {active && (
                  <motion.span
                    layoutId="team-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-emerald-400/45 bg-emerald-500/20"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
            })}
          </div>
        )}

        <div className="mt-10 space-y-10">
          {memberGroups.map((group) => (
            <motion.div key={group.category} layout>
              <h3 className="mb-5 font-display text-xl font-semibold text-white sm:text-2xl">
                {group.title}
              </h3>
              <motion.div
                layout
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
              >
                <AnimatePresence mode="popLayout">
                  {group.members.map((member) => {
              return (
                <motion.article
                  key={member.id}
                  layout
                  variants={cardReveal}
                  initial="hidden"
                  animate="visible"
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="forge-card group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/[0.08] bg-gradient-to-br from-[#1a211a] via-[#111411] to-[#090b09]">
                    {member.imageUrl ? (
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative flex h-full w-full items-center justify-center">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 forge-dot-bg opacity-40"
                        />
                        <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.03] transition-all duration-300 group-hover:border-cyan-400/45 group-hover:bg-blue-500/10">
                          <span className="font-display text-2xl font-bold tracking-wider text-slate-200">
                            {member.initials}
                          </span>
                        </div>
                      </div>
                    )}

                    <span className="absolute top-3 left-3 rounded-full border border-white/12 bg-[#090b09]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan-200">
                      {member.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-base font-semibold text-white group-hover:text-cyan-100">
                        {member.name}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-blue-300">
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>{member.role}</span>
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {member.domain}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-end border-t border-white/[0.06] pt-3.5">
                      <div className="flex items-center gap-2">
                        {member.linkedinUrl ? (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} LinkedIn`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-blue-300"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span
                            title="LinkedIn profile pending configuration"
                            aria-label="LinkedIn pending"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-slate-500"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                          </span>
                        )}

                        {member.githubUrl ? (
                          <a
                            href={member.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${member.name} GitHub`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        ) : (
                          <span
                            title="GitHub profile pending configuration"
                            aria-label="GitHub pending"
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.02] text-slate-500"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
                  })}
                </AnimatePresence>
              </motion.div>
            </motion.div>
          ))}
        </div>
        {!loadError && members.length === 0 && (
          <p role="status" className="forge-card mt-8 rounded-xl border px-5 py-4 text-sm text-slate-300">
            {publishedMembers.length === 0
              ? 'Team profiles will be added here when they are ready.'
              : 'No team members in this category yet.'}
          </p>
        )}
      </div>
    </section>
  );
}
