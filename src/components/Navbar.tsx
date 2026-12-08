import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navItems } from '../data/clubData';
import { FORGE_EASE } from '../lib/animations';
import { useModalBehavior } from '../lib/useModalBehavior';
import { cn } from '../lib/utils';
import { ForgeLogo } from './ForgeLogo';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useModalBehavior(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...navItems.map((item) => item.id), 'join'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-32% 0px -48% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const mobileLinks = [...navItems, { label: 'Join Us', href: '#join', id: 'join' }];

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
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
          aria-label="TECHFORGE Home"
        >
          <ForgeLogo size="sm" showSubtext />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={() => setActiveId(item.id)}
                  className={cn(
                    'relative inline-flex items-center rounded-lg px-3.5 py-2 text-xs font-medium uppercase tracking-wider transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-blue-400',
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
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

        <div className="flex items-center gap-3">
          <a
            href="#join"
            className={cn(
              'hidden items-center gap-1.5 rounded-full border px-4 py-2 font-mono text-xs font-medium uppercase tracking-wider transition-all duration-200 focus-visible:outline-2 focus-visible:outline-blue-400 sm:inline-flex',
              activeId === 'join'
                ? 'border-cyan-400/70 bg-blue-500/25 text-white'
                : 'border-blue-400/35 bg-blue-500/10 text-blue-200 hover:border-blue-400/70 hover:bg-blue-500/20 hover:text-white'
            )}
          >
            <span>Join Us</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/25 hover:text-white lg:hidden"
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
                        onClick={() => {
                          setActiveId(item.id);
                          setMobileOpen(false);
                        }}
                        className={cn(
                          'flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors',
                          isActive
                            ? 'border border-blue-500/35 bg-blue-500/15 text-white'
                            : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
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
