import { useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { appPath } from '../lib/sitePaths';

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  strength?: number;
  variant?: 'primary' | 'secondary' | 'ghost';
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

export function MagneticButton({
  children,
  className,
  href,
  target,
  rel,
  onClick,
  strength = 0.12,
  variant = 'primary',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [rippleId, setRippleId] = useState(0);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 320, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 320, damping: 22, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const handleClick = () => {
    setRippleId((id) => id + 1);
    onClick?.();
  };

  const baseStyles = cn(
    'cyber-button relative inline-flex items-center justify-center gap-2.5 px-6 py-3 text-[0.9375rem] font-semibold tracking-normal focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-cyan-300 cursor-pointer select-none overflow-hidden group',
    variant === 'primary' && 'cyber-button-primary',
    variant === 'secondary' && 'cyber-button-secondary',
    variant === 'ghost' && 'cyber-button-ghost',
    className
  );

  const inner = (
    <>
      {variant === 'primary' && (
        <span aria-hidden="true" className="button-border" />
      )}
      <span aria-hidden="true" className="button-sweep" />
      {rippleId > 0 && <span key={rippleId} className="button-ripple" aria-hidden="true" />}
      <span className="button-content relative z-10 inline-flex items-center gap-2">
        {children}
        {variant === 'secondary' && <ArrowRight className="button-arrow" size={16} aria-hidden="true" />}
      </span>
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={reduced ? undefined : { x: springX, y: springY }}
      className="inline-block"
    >
      {href ? (
        <a
          href={appPath(href)}
          target={target}
          rel={rel}
          onClick={handleClick}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={handleClick}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
