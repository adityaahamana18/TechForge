import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PagePreloaderProps {
  onComplete: () => void;
}

type LogoPieceCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

const sequenceStorageKey = 'techforge:forge-sequence-seen';
const hexCharacters = '0123456789ABCDEF';
const wordmark = 'TECHFORGE';

function LogoPiece({ corner, color }: { corner: LogoPieceCorner; color: string }) {
  const clip = {
    'top-left': { x: 0, y: 0 },
    'top-right': { x: 50, y: 0 },
    'bottom-left': { x: 0, y: 50 },
    'bottom-right': { x: 50, y: 50 },
  }[corner];

  return (
    <span className={`forge-piece forge-piece-${corner}`} style={{ color }} aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false">
        <defs>
          <clipPath id={`forge-clip-${corner}`}>
            <rect x={clip.x} y={clip.y} width="50" height="50" />
          </clipPath>
          <clipPath id={`forge-disc-${corner}`}>
            <circle cx="50" cy="50" r="50" />
          </clipPath>
        </defs>
        <g clipPath={`url(#forge-clip-${corner})`}>
          <image
            href="/images/techforge-crest.png"
            x="0"
            y="0"
            width="100"
            height="100"
            preserveAspectRatio="xMidYMid slice"
            clipPath={`url(#forge-disc-${corner})`}
          />
        </g>
      </svg>
    </span>
  );
}

function SparkCanvas({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!active || !canvas || !context || document.hidden) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#ff7a18', '#00f0ff', '#ffffff', '#8b5cf6'];
    const particles = Array.from({ length: 144 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 7.2;
      return {
        x: width / 2 + Math.cos(angle) * 9,
        y: height / 2 + Math.sin(angle) * 9,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.65 + Math.random() * 0.35,
        size: 0.7 + Math.random() * 1.7,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    let frameId = 0;
    const draw = () => {
      context.clearRect(0, 0, width, height);
      let alive = false;
      particles.forEach((particle) => {
        if (particle.life <= 0) return;
        alive = true;
        particle.x += particle.vx;
        particle.y += particle.vy;
        particle.vy += 0.075;
        particle.vx *= 0.986;
        particle.vy *= 0.986;
        particle.life -= 0.018;
        context.globalAlpha = Math.max(0, particle.life);
        context.strokeStyle = particle.color;
        context.lineWidth = particle.size;
        context.shadowBlur = 9;
        context.shadowColor = particle.color;
        context.beginPath();
        context.moveTo(particle.x, particle.y);
        context.lineTo(particle.x - particle.vx * 1.8, particle.y - particle.vy * 1.8);
        context.stroke();
      });
      context.globalAlpha = 1;
      context.shadowBlur = 0;
      if (alive && !document.hidden) frameId = window.requestAnimationFrame(draw);
    };

    const resume = () => {
      if (!document.hidden && frameId === 0) frameId = window.requestAnimationFrame(draw);
    };
    const pause = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };
    document.addEventListener('visibilitychange', resume);
    document.addEventListener('visibilitychange', pause);
    frameId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener('visibilitychange', resume);
      document.removeEventListener('visibilitychange', pause);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="forge-spark-canvas" aria-hidden="true" />;
}

export function PagePreloader({ onComplete }: PagePreloaderProps) {
  const reduced = useReducedMotion();
  const [fast] = useState(() => {
    try {
      return window.sessionStorage.getItem(sequenceStorageKey) === '1';
    } catch {
      return false;
    }
  });
  const duration = reduced ? 440 : fast ? 1400 : 5000;
  const [elapsed, setElapsed] = useState(0);
  const [visible, setVisible] = useState(true);
  const [scramble, setScramble] = useState(() =>
    Array.from({ length: wordmark.length }, () => hexCharacters[Math.floor(Math.random() * hexCharacters.length)])
  );
  const [letterDirections] = useState(() =>
    wordmark.split('').map(() => ({
      x: Math.random() < 0.5 ? '-80px' : '80px',
      y: Math.random() < 0.5 ? '-52px' : '52px',
    }))
  );
  const completedRef = useRef(false);
  const intervalRef = useRef<number | null>(null);
  const completionRef = useRef<number | null>(null);
  const failSafeRef = useRef<number | null>(null);

  const complete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
    if (completionRef.current !== null) window.clearTimeout(completionRef.current);
    if (failSafeRef.current !== null) window.clearTimeout(failSafeRef.current);
    setVisible(false);
    onComplete();
  }, [onComplete]);
  const scramblingActive = elapsed >= duration * 0.52 && elapsed <= duration * 0.84;

  useEffect(() => {
    if (!visible) return;
    const htmlOverflow = document.documentElement.style.overflow;
    const bodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = htmlOverflow;
      document.body.style.overflow = bodyOverflow;
    };
  }, [visible]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(sequenceStorageKey, '1');
    } catch {
      // Storage can be unavailable in private browsing; the in-memory sequence still works.
    }

    failSafeRef.current = window.setTimeout(complete, 7000);
    if (reduced) {
      setElapsed(duration);
      completionRef.current = window.setTimeout(complete, duration);
    } else {
      const start = performance.now();
      intervalRef.current = window.setInterval(() => {
        const next = Math.min(performance.now() - start, duration);
        setElapsed(next);
        if (next >= duration) {
          if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
          intervalRef.current = null;
          completionRef.current = window.setTimeout(complete, 70);
        }
      }, 24);
    }

    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      if (completionRef.current !== null) window.clearTimeout(completionRef.current);
      if (failSafeRef.current !== null) window.clearTimeout(failSafeRef.current);
    };
  }, [complete, duration, reduced]);

  useEffect(() => {
    if (reduced || !scramblingActive) return;
    const timer = window.setInterval(() => {
      setScramble(Array.from(
        { length: wordmark.length },
        () => hexCharacters[Math.floor(Math.random() * hexCharacters.length)]
      ));
    }, 58);
    return () => window.clearInterval(timer);
  }, [duration, reduced, scramblingActive]);

  // Forge Sequence timeline: void 0-12%, scatter 12-40%, impact 40-52%,
  // reveal 52-84%, then blast-door exit. Base duration is five seconds.
  const fraction = Math.min(elapsed / duration, 1);
  const phase = reduced
    ? 'reduced'
    : fraction < 0.12
      ? 'void'
      : fraction < 0.4
        ? 'scatter'
        : fraction < 0.52
          ? 'impact'
          : fraction < 0.84
            ? 'reveal'
            : 'exit';
  const progress = Math.round(fraction * 100);
  const status = fraction < 0.38 ? 'Compiling assets...' : fraction < 0.78 ? 'Securing connection...' : 'Ready.';
  const impactActive = phase === 'impact' && !reduced;
  const timingStyle = {
    '--scatter-duration': `${duration * 0.28}ms`,
    '--exit-duration': `${duration * 0.16}ms`,
    '--letter-step': `${duration < 2000 ? 20 : 54}ms`,
    '--letter-lock': `${duration < 2000 ? 110 : 330}ms`,
  } as CSSProperties;

  const renderLetters = (door: 'top' | 'bottom') => (
    wordmark.split('').map((letter, index) => {
      const step = duration < 2000 ? 20 : 54;
      const lockDelay = duration < 2000 ? 110 : 330;
      const settled = reduced || elapsed >= duration * 0.52 + index * step + lockDelay;
      const direction = letterDirections[index];
      return (
        <span
          className="forge-letter"
          key={`${door}-${index}`}
          style={{
            '--letter-delay': `${index * step}ms`,
            '--letter-x': direction.x,
            '--letter-y': direction.y,
          } as CSSProperties}
        >
          {settled ? letter : scramble[index]}
        </span>
      );
    })
  );

  const handleSkip = () => {
    setElapsed(duration);
    complete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="forge-sequence"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: reduced ? 0.24 : 0.18, ease: 'easeOut' } }}
          className={`forge-sequence phase-${phase} ${fast ? 'is-fast' : ''}`}
          style={timingStyle}
          role="status"
          aria-live="polite"
          aria-label="TechForge is initializing"
        >
          {!reduced && (
            <>
              <div className="forge-perspective-grid" aria-hidden="true" />
              <div className="forge-dust" aria-hidden="true">
                {Array.from({ length: 18 }, (_, index) => (
                  <i
                    key={index}
                    style={{
                      '--dust-x': `${(index * 47 + 13) % 100}%`,
                      '--dust-y': `${(index * 67 + 7) % 100}%`,
                      '--dust-delay': `${(index % 7) * -0.8}s`,
                      '--dust-duration': `${4 + (index % 5)}s`,
                    } as CSSProperties}
                  />
                ))}
              </div>
              <div className="forge-heartbeat" aria-hidden="true" />
              <div className="forge-impact-flash" aria-hidden="true" />
              <div className="forge-shockwave" aria-hidden="true" />
              <svg className="forge-arcs" viewBox="0 0 300 300" aria-hidden="true">
                <path d="M40 48 104 112m156-64-64 64m-156 140 64-64m156 64-64-64" />
                <path d="m40 48 71 53m149-53-71 53M40 252l71-53m149 53-71-53" />
              </svg>
              <SparkCanvas active={impactActive} />
            </>
          )}

          <button type="button" className="forge-skip" onClick={handleSkip} aria-label="Skip the TechForge loading sequence">
            Skip <span aria-hidden="true">↗</span>
          </button>

          <div className="forge-logo-composite" aria-label="TechForge logo mark" role="img">
            <LogoPiece corner="top-left" color="#00f0ff" />
            <LogoPiece corner="top-right" color="#8b5cf6" />
            <LogoPiece corner="bottom-left" color="#ff2e97" />
            <LogoPiece corner="bottom-right" color="#ffffff" />
            <span className="forge-logo-sweep" aria-hidden="true" />
          </div>

          <div className="forge-word-reveal">
            <div className="forge-word-doors" role="img" aria-label={wordmark}>
              <span className="forge-word-door forge-word-top" aria-hidden="true">{renderLetters('top')}</span>
              <span className="forge-word-door forge-word-bottom" aria-hidden="true">{renderLetters('bottom')}</span>
            </div>
            <span className="forge-reveal-rule" aria-hidden="true" />
            <p className="forge-tagline">[Engineering the Future]</p>
          </div>

          <div className="forge-loader-progress">
            <div
              className="forge-progress-track"
              role="progressbar"
              aria-label="Forge sequence progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span style={{ transform: `scaleX(${fraction})` }} />
            </div>
            <div className="forge-progress-meta">
              <span>{status}</span>
              <span>{String(progress).padStart(2, '0')}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
