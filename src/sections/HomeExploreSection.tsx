import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { aboutData, domainsData, navItems } from '../data/clubData';
import { appPath } from '../lib/sitePaths';

const pageDescriptions: Record<string, string> = {
  events: 'Workshops and meetups as dates are confirmed.',
  projects: 'Student work as projects are ready to share.',
  team: 'The students and coordinators behind the club.',
  impact: 'Updates and milestones as the club grows.',
};

export function HomeExploreSection() {
  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              About TechForge
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-white sm:text-4xl">
              A student club for learning by doing.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {aboutData.storyBody}
            </p>
            <a
              href={appPath('/about')}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
            >
              More about the club
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="forge-card rounded-2xl border p-6 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-300">
              Start where you are
            </p>
            <p className="mt-3 font-display text-xl font-semibold text-white">
              Curious about tech? You can start here.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Explore an area that interests you, learn alongside other students, and build at your own pace.
            </p>
            <a
              href={appPath('/domains')}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
            >
              Explore the domains
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
                Find an area to explore
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                What would you like to learn?
              </h2>
            </div>
            <a
              href={appPath('/domains')}
              className="inline-flex items-center gap-2 text-sm font-medium text-emerald-300 transition-colors hover:text-emerald-200"
            >
              See all {domainsData.length} areas
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domainsData.slice(0, 3).map((domain) => (
              <a
                key={domain.id}
                href={appPath('/domains')}
                className="forge-card group rounded-xl border p-5 transition-transform hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {domain.name}
                  </h3>
                  <ArrowUpRight className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {domain.shortDesc}
                </p>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-amber-300">
                Around the club
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-white sm:text-3xl">
                More to explore.
              </h2>
            </div>
            <a
              href={appPath('/join')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              Join TechForge
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {navItems
              .filter((item) => item.id in pageDescriptions)
              .map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="forge-card group rounded-xl border p-5 transition-transform hover:-translate-y-0.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.label}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-emerald-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {pageDescriptions[item.id]}
                  </p>
                </a>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
