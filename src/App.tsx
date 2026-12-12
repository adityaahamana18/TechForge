import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AdminDashboard } from './admin/AdminDashboard';
import { CustomCursor } from './components/CustomCursor';
import { AmbientBackground } from './components/AmbientBackground';
import { Navbar } from './components/Navbar';
import { PagePreloader } from './components/PagePreloader';
import { ScrollProgress } from './components/ScrollProgress';
import { AboutSection } from './sections/AboutSection';
import { DomainsSection } from './sections/DomainsSection';
import { EventsSection } from './sections/EventsSection';
import { Footer } from './sections/Footer';
import { HeroSection } from './sections/HeroSection';
import { HomeExperienceSection } from './sections/HomeExperienceSection';
import { ImpactSection } from './sections/ImpactSection';
import { JoinSection } from './sections/JoinSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TeamSection } from './sections/TeamSection';
import { SiteContentProvider } from './lib/SiteContentContext';
import { appPath, currentAppPath } from './lib/sitePaths';

type PageKey =
  | 'home'
  | 'about'
  | 'domains'
  | 'events'
  | 'projects'
  | 'team'
  | 'impact'
  | 'join';

const pageByPath: ReadonlyMap<string, PageKey> = new Map([
  ['/', 'home'],
  ['/about', 'about'],
  ['/domains', 'domains'],
  ['/events', 'events'],
  ['/projects', 'projects'],
  ['/team', 'team'],
  ['/impact', 'impact'],
  ['/join', 'join'],
]);

const pageTitles: Record<PageKey, string> = {
  home: 'TECHFORGE — Student Tech Club | MITS Gwalior',
  about: 'About TechForge | MITS Gwalior',
  domains: 'Domains | TechForge',
  events: 'Events | TechForge',
  projects: 'Projects | TechForge',
  team: 'Team | TechForge',
  impact: 'Our Progress | TechForge',
  join: 'Join TechForge | MITS Gwalior',
};

export function App() {
  const [ready, setReady] = useState(false);
  const pathname = currentAppPath(window.location.pathname).replace(/\/+$/, '') || '/';
  const page = pageByPath.get(pathname);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    document.title =
      pathname === '/admin'
        ? 'TechForge Admin'
        : page
          ? pageTitles[page]
          : 'Page not found | TechForge';
  }, [page, pathname]);

  if (pathname === '/admin') {
    return <AdminDashboard />;
  }

  return (
    <SiteContentProvider>
      <MotionConfig reducedMotion="user">
        <div className="app-shell relative min-h-screen text-[#f4f6fb]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        {page === 'home' && <PagePreloader onComplete={handlePreloaderComplete} />}
        {page === 'home' && <AmbientBackground />}
        <ScrollProgress />
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          {page === 'home' ? (
            <>
              <HeroSection ready={ready} />
              <HomeExperienceSection />
            </>
          ) : page === 'about' ? (
            <AboutSection />
          ) : page === 'domains' ? (
            <DomainsSection />
          ) : page === 'events' ? (
            <EventsSection />
          ) : page === 'projects' ? (
            <ProjectsSection />
          ) : page === 'team' ? (
            <TeamSection />
          ) : page === 'impact' ? (
            <ImpactSection />
          ) : page === 'join' ? (
            <JoinSection />
          ) : (
            <section className="mx-auto max-w-7xl px-4 pt-40 pb-24 sm:px-6 lg:px-8">
              <h1 className="font-display text-4xl font-semibold text-white">
                Page not found
              </h1>
              <a
                href={appPath('/')}
                className="mt-5 inline-flex text-sm text-emerald-300 hover:text-emerald-200"
              >
                Return to the homepage
              </a>
            </section>
          )}
        </main>

        <Footer minimal={page === 'home'} />
        </div>
      </MotionConfig>
    </SiteContentProvider>
  );
}

export default App;
