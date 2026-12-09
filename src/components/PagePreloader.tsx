import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FORGE_EASE } from '../lib/animations';

interface PagePreloaderProps {
  onComplete: () => void;
}

export function PagePreloader({ onComplete }: PagePreloaderProps) {
  const [visible, setVisible] = useState(true);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      onComplete();
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      onComplete();
    }, 1750);

    return () => window.clearTimeout(timer);
  }, [onComplete, reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="forge-preloader"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.38, ease: FORGE_EASE },
          }}
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#090b09]"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(18,92,48,0.2),transparent_58%)]" />
          <div className="pointer-events-none absolute inset-0 forge-grid-bg opacity-30" />

          <div className="relative flex flex-col items-center px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.82 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: FORGE_EASE }}
              className="relative flex h-48 w-48 items-center justify-center sm:h-56 sm:w-56"
            >
              <motion.div
                className="absolute inset-2 rounded-full border-b-transparent border-l-transparent border-r-emerald-300/50 border-t-2 border-t-emerald-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-0 rounded-full border border-[#d3a85e]/35"
                initial={{ scale: 0.82, opacity: 0 }}
                animate={{ scale: [0.82, 1.08, 1], opacity: [0, 0.85, 0.5] }}
                transition={{ duration: 1.2, times: [0, 0.65, 1], ease: FORGE_EASE }}
              />
              <div className="absolute inset-5 overflow-hidden rounded-full">
                <motion.img
                  src="/images/techforge-crest.png"
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                  style={{ clipPath: 'inset(0 50% 0 0)' }}
                  initial={{ x: -56, rotate: -10, opacity: 0.35 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 17, delay: 0.12 }}
                />
                <motion.img
                  src="/images/techforge-crest.png"
                  alt=""
                  className="absolute inset-0 h-full w-full object-contain"
                  style={{ clipPath: 'inset(0 0 0 50%)' }}
                  initial={{ x: 56, rotate: 10, opacity: 0.35 }}
                  animate={{ x: 0, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 150, damping: 17, delay: 0.12 }}
                />
                <motion.div
                  className="absolute inset-0 bg-emerald-200/50"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: [0, 0.34, 0] }}
                  transition={{ duration: 0.5, delay: 0.78, ease: 'easeOut' }}
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12, letterSpacing: '0.5em' }}
              animate={{ opacity: 1, y: 0, letterSpacing: '0.22em' }}
              transition={{ duration: 0.55, delay: 0.72, ease: FORGE_EASE }}
              className="mt-4 font-display text-3xl font-semibold text-white"
            >
              TECH<span className="text-emerald-400">FORGE</span>
            </motion.div>
            <motion.span
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.9, ease: FORGE_EASE }}
              className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#d3a85e]"
            >
              Centre for CST
            </motion.span>

            <div className="mt-7 h-[2px] w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.5, delay: 0.1, ease: 'linear' }}
                className="h-full origin-left bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
