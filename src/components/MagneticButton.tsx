import { isValidElement, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { cn } from '../lib/utils';

const scrambleCharacters = '0123456789ABCDEF';

function getTextContent(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getTextContent).join('');
  if (isValidElement<{ children?: ReactNode }>(node)) return getTextContent(node.props.children);
  return '';
}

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
  strength = 0.28,
  variant = 'primary',
  type = 'button',
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [rippleId, setRippleId] = useState(0);
  const [scrambleActive, setScrambleActive] = useState(false);
  const [scrambleText, setScrambleText] = useState('');
  const scrambleInterval = useRef<number | null>(null);
  const scrambleTimeout = useRef<number | null>(null);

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
    if (scrambleInterval.current !== null) window.clearInterval(scrambleInterval.current);
    if (scrambleTimeout.current !== null) window.clearTimeout(scrambleTimeout.current);
    setScrambleActive(false);
  };

  const scrambleLabel = getTextContent(children);
  const handleMouseEnter = () => {
    if (variant !== 'secondary' || reduced || !scrambleLabel) return;
    if (scrambleInterval.current !== null) window.clearInterval(scrambleInterval.current);
    if (scrambleTimeout.current !== null) window.clearTimeout(scrambleTimeout.current);
    setScrambleActive(true);

    let frames = 0;
    scrambleInterval.current = window.setInterval(() => {
      frames += 1;
      const next = Array.from(scrambleLabel, (character) =>
        character === ' '
          ? ' '
          : scrambleCharacters[Math.floor(Math.random() * scrambleCharacters.length)]
      ).join('');
      setScrambleText(next);
      if (frames >= 5) {
        if (scrambleInterval.current !== null) window.clearInterval(scrambleInterval.current);
        scrambleInterval.current = null;
        setScrambleText(scrambleLabel);
        scrambleTimeout.current = window.setTimeout(() => setScrambleActive(false), 80);
      }
    }, 42);
  };

  const handleClick = () => {
    setRippleId((id) => id + 1);
    onClick?.();
  };

  useEffect(() => () => {
    if (scrambleInterval.current !== null) window.clearInterval(scrambleInterval.current);
    if (scrambleTimeout.current !== null) window.clearTimeout(scrambleTimeout.current);
  }, []);

  const baseStyles = cn(
    'cyber-button relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-medium tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 cursor-pointer select-none overflow-hidden group',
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
      <span className={`button-content relative z-10 inline-flex items-center gap-2 ${scrambleActive ? 'is-scrambling' : ''}`}>
        {children}
      </span>
      {scrambleActive && (
        <span className="button-scramble-overlay" aria-hidden="true">{scrambleText || scrambleLabel}</span>
      )}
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
          href={href}
          target={target}
          rel={rel}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {inner}
        </a>
      ) : (
        <button
          type={type}
          onClick={handleClick}
          onMouseEnter={handleMouseEnter}
          aria-label={ariaLabel}
          className={baseStyles}
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}
