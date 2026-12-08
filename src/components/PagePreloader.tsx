import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FORGE_EASE } from '../lib/animations';

interface PagePreloaderProps {
  onComplete: () => void;
}

/**
 * Lightweight, non-blocking entrance reveal: hero content stays rendered underneath
 * and completes quickly (~450ms) without hurting initial content visibility or LCP.
 */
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
    }, 440);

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
          className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#07080d]"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4 px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, ease: FORGE_EASE }}
              className="flex items-center gap-2.5"
            >
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="font-display text-lg font-bold tracking-[0.22em] text-white">
                TECH<span className="text-blue-400">FORGE</span>
              </span>
            </motion.div>
            <div className="h-[2px] w-40 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, ease: FORGE_EASE }}
                className="h-full origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
