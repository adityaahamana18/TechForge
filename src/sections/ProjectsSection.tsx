import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, Layers, X } from 'lucide-react';
import { projectsData, type ProjectItem } from '../data/clubData';
import { cardReveal, fadeInUp, FORGE_EASE, staggerContainer, viewportConfig } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { toProjectItem } from '../lib/contentAdapters';
import { supabase } from '../lib/supabase';
import { useSiteContent } from '../lib/SiteContentContext';
import { cn } from '../lib/utils';

export function ProjectsSection() {
  const { copy } = useSiteContent();
  const [projects, setProjects] = useState(projectsData);
  const [loadError, setLoadError] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  useModalBehavior(Boolean(selectedProject), () => setSelectedProject(null));

  useEffect(() => {
    if (!supabase) return;
    const client = supabase;
    let active = true;

    const loadProjects = async () => {
      try {
        const { data, error } = await client
          .from('projects')
          .select('*')
          .eq('is_published', true)
          .order('sort_order');

        if (!active) return;
        if (error) {
          setProjects([]);
          setLoadError(`Unable to load projects from Supabase: ${error.message}`);
          return;
        }

        setProjects((data ?? []).map(toProjectItem));
      } catch (error) {
        if (!active) return;
        setProjects([]);
        setLoadError(
          error instanceof Error
            ? `Unable to reach Supabase: ${error.message}`
            : 'Unable to reach Supabase while loading projects.'
        );
      }
    };

    void loadProjects();
    return () => {
      active = false;
    };
  }, []);

  const publishedProjects = projects.filter((project) => !project.isTemplate);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-white/[0.06] py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 left-0 h-[420px] w-[420px] forge-glow-cyan"
      />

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
              Projects
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              className="mt-4 font-display text-3xl font-bold tracking-[-0.025em] text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.1]"
            >
              {copy('projects.heading', 'Projects made by students.')}
            </motion.h2>
          </div>

          <motion.p
            variants={fadeInUp}
            className="max-w-md text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            {copy(
              'projects.description',
              'Explore projects built by TechForge for students and the MITS community.'
            )}
          </motion.p>
        </motion.div>

        {loadError && (
          <p role="alert" className="mt-6 rounded-xl border border-red-400/25 bg-red-500/10 px-4 py-3 text-sm text-red-200">
            {loadError}
          </p>
        )}

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportConfig}
          className="mt-12 grid grid-cols-1 gap-6 lg:mt-14 lg:grid-cols-12"
        >
          {publishedProjects.map((project, index) => {
            const isHeroSpan = index === 0 || index === 3;
            return (
              <motion.article
                key={project.id}
                variants={cardReveal}
                className={cn(
                  'forge-card group relative flex flex-col overflow-hidden rounded-3xl border transition-all duration-300',
                  isHeroSpan ? 'lg:col-span-7' : 'lg:col-span-5'
                )}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  data-cursor="VIEW"
                  aria-label={`Inspect ${project.title}`}
                  className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-white/[0.08] bg-[#090b09] text-left focus-visible:outline-2 focus-visible:outline-emerald-400"
                >
                  <img
                    src={project.coverImage}
                    alt={`${project.title} visual preview`}
                    width={1200}
                    height={675}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111411] via-transparent to-black/20"
                  />

                  <div className="absolute top-4 right-4 left-4 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-[#090b09]/85 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-widest text-emerald-200">
                      {project.code} • {project.domain}
                    </span>
                  </div>
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-100 sm:text-2xl">
                          {project.title}
                        </h3>
                        <p className="mt-1 font-mono text-xs text-blue-300">
                          {project.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} architecture`}
                        className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.04] text-slate-300 transition-colors hover:border-blue-400/50 hover:text-white"
                      >
                        <Layers className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-4 border-t border-white/[0.06] pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        {project.githubUrl ? (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>GitHub</span>
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3.5 py-1.5 font-mono text-[11px] text-slate-400">
                            <Github className="h-3.5 w-3.5" />
                            <span>Repo Pending</span>
                          </span>
                        )}

                        {project.liveUrl ? (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/12 px-3.5 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-blue-400/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-200 transition-colors hover:border-blue-400/60 hover:bg-blue-500/20 hover:text-white"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Project details</span>
                          </button>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex cursor-pointer items-center gap-1 font-mono text-xs text-slate-300 transition-colors hover:text-cyan-300"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
        {!loadError && publishedProjects.length === 0 && (
          <p role="status" className="forge-card mt-8 rounded-xl border px-5 py-4 text-sm text-slate-300">
            No student projects have been published yet. Check back soon.
          </p>
        )}
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.24, ease: FORGE_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="forge-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-black/90"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-[16/8] w-full overflow-hidden border-b border-white/10">
                <img
                  src={selectedProject.coverImage}
                  alt={selectedProject.title}
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="p-6 sm:p-8">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-300">
                  {selectedProject.code} · {selectedProject.domain}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {selectedProject.description}
                </p>

                <div className="mt-4 rounded-xl border border-blue-400/20 bg-blue-500/[0.06] p-3.5 font-mono text-xs leading-relaxed text-blue-200">
                  {selectedProject.architectureNote}
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {selectedProject.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white hover:bg-white/5"
                    >
                      <Github className="h-4 w-4" />
                      <span>Repository</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="cursor-pointer rounded-full bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-xs font-medium uppercase tracking-wider text-white"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
