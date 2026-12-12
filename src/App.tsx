import { useCallback, useState } from 'react';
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
import { ImpactSection } from './sections/ImpactSection';
import { JoinSection } from './sections/JoinSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { TeamSection } from './sections/TeamSection';
import { SiteContentProvider } from './lib/SiteContentContext';

const isAdmin = window.location.pathname === '/admin';

export function App() {
  const [ready, setReady] = useState(false);
  const handlePreloaderComplete = useCallback(() => setReady(true), []);

  if (isAdmin) return <AdminDashboard />;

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

          <PagePreloader onComplete={handlePreloaderComplete} />
          <AmbientBackground />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />

          <main id="main-content">
            <HeroSection ready={ready} />
            <AboutSection />
            <DomainsSection />
            <ProjectsSection />
            <EventsSection />
            <TeamSection />
            <ImpactSection />
            <JoinSection />
          </main>

          <Footer />
        </div>
      </MotionConfig>
    </SiteContentProvider>
  );
}

export default App;
