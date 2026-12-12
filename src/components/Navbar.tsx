import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';
import { FORGE_EASE } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { cn } from '../lib/utils';
import { ForgeLogo } from './ForgeLogo';
import { MagneticButton } from './MagneticButton';

const primaryNavItems = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Domains', href: '#domains', id: 'domains' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Events', href: '#events', id: 'events' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash;
  const activeId =
    hash
      ? hash.replace('#', '')
      : primaryNavItems.find((item) => item.href === pathname)?.id ?? 'home';

  useModalBehavior(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const mobileLinks = [...primaryNavItems, { label: 'Join TechForge', href: '#join', id: 'join' }];

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-4 pt-3 sm:px-6 lg:px-8">
      <nav
        aria-label="Primary Navigation"
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 sm:py-3',
          scrolled
            ? 'border-white/12 bg-[#090b12]/88 shadow-[0_12px_40px_rgba(0,0,0,0.55)] backdrop-blur-xl'
            : 'border-white/[0.07] bg-[#090b12]/60 backdrop-blur-md'
        )}
      >
        <a
          href="/"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          aria-label="TECHFORGE Home"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        >
          <ForgeLogo size="sm" />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryNavItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'relative inline-flex items-center rounded-lg px-3.5 py-2 text-sm font-medium text-[#A3ADBD] transition-colors duration-200 hover:text-[#F5F7FA] focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-cyan-300',
                    isActive ? 'text-[#F5F7FA]' : 'hover:text-[#F5F7FA]'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute right-3 bottom-1 left-3 h-[2px] rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <img
            src="/images/mits-crest.png"
            alt="Madhav Institute of Technology and Science"
            className="h-8 w-auto object-contain sm:h-10"
          />
          <MagneticButton href="#join" variant="primary" className="nav-join-button">
            Join <ArrowRight size={14} />
          </MagneticButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-cyan-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 -z-10 bg-black/60 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-navigation-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: FORGE_EASE }}
              className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-white/12 bg-[#0a0d16]/95 p-4 shadow-2xl backdrop-blur-xl lg:hidden"
            >
              <ul className="flex flex-col gap-1">
                {mobileLinks.map((item, idx) => {
                  const isActive = activeId === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03 }}
                    >
                      <a
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'border border-cyan-400/25 bg-cyan-400/[0.08] text-[#F5F7FA]'
                              : 'text-[#A3ADBD] hover:bg-white/[0.05] hover:text-[#F5F7FA]'
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono text-[11px] text-slate-400">
                          0{idx + 1}
                        </span>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
