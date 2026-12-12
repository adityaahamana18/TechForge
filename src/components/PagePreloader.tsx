import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PagePreloaderProps {
  onComplete: () => void;
}

type LogoPieceCorner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

const sequenceStorageKey = 'techforge:forge-sequence-seen';
const wordmark = 'TECHFORGE';
const FORGE_TIMELINE = {
  full: {
    durationMs: 4500,
    voidMs: 500,
    scatterMs: 1300,
    impactMs: 600,
    revealMs: 1400,
    exitMs: 700,
    letterStaggerMs: 40,
    letterRiseMs: 320,
    wordSweepDelayMs: 760,
    wordSweepMs: 640,
    ruleDrawMs: 520,
    taglineFadeMs: 360,
    taglineDelayMs: 240,
  },
  repeat: {
    durationMs: 1250,
    voidMs: 140,
    scatterMs: 360,
    impactMs: 160,
    revealMs: 400,
    exitMs: 190,
    letterStaggerMs: 12,
    letterRiseMs: 200,
    wordSweepDelayMs: 90,
    wordSweepMs: 300,
    ruleDrawMs: 200,
    taglineFadeMs: 160,
    taglineDelayMs: 40,
  },
  reducedDurationMs: 500,
  failSafeMs: 7000,
  progressIntervalMs: 24,
  shakeMs: 150,
  shockwaveMs: 560,
  logoSweepMs: 520,
  sparkCount: 72,
  completionDelayMs: 70,
  exitFadeMs: 180,
} as const;

function LogoPiece({ corner, color }: { corner: LogoPieceCorner; color: string }) {
  const clip = {
    'top-left': { x: 0, y: 0 },
    'top-right': { x: 50, y: 0 },
    'bottom-left': { x: 0, y: 50 },
    'bottom-right': { x: 50, y: 50 },
  }[corner];

  return (
    <span className={`forge-piece forge-piece-${corner}`} style={{ color }} aria-hidden="true">
      <svg viewBox="0 0 100 100" focusable="false" aria-hidden="true">
        <defs>
          <clipPath id={`forge-clip-${corner}`}>
            <rect x={clip.x} y={clip.y} width="50" height="50" />
          </clipPath>
        </defs>
        <g clipPath={`url(#forge-clip-${corner})`}>
          <path
            d="M50 5 88 27v46L50 95 12 73V27L50 5Z"
            fill="#0b0f18"
            fillOpacity="0.94"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M25 34h50M50 34v35M58 48h17M58 48v21M58 58h14"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <path
            d="m76 22 4-7 4 7 7 4-7 4-4 7-4-7-7-4 7-4Z"
            fill="currentColor"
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

    const colors = ['#ff7a18', '#00e5ff', '#ffffff', '#7c5cff'];
    const particles = Array.from({ length: FORGE_TIMELINE.sparkCount }, () => {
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
  const timing = fast ? FORGE_TIMELINE.repeat : FORGE_TIMELINE.full;
  const duration = reduced
    ? FORGE_TIMELINE.reducedDurationMs
    : timing.durationMs;
  const [elapsed, setElapsed] = useState(0);
  const [visible, setVisible] = useState(true);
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

    failSafeRef.current = window.setTimeout(complete, FORGE_TIMELINE.failSafeMs);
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
          completionRef.current = window.setTimeout(complete, FORGE_TIMELINE.completionDelayMs);
        }
      }, FORGE_TIMELINE.progressIntervalMs);
    }

    return () => {
      if (intervalRef.current !== null) window.clearInterval(intervalRef.current);
      if (completionRef.current !== null) window.clearTimeout(completionRef.current);
      if (failSafeRef.current !== null) window.clearTimeout(failSafeRef.current);
    };
  }, [complete, duration, reduced]);

  const fraction = Math.min(elapsed / duration, 1);
  const voidEnd = timing.voidMs;
  const scatterEnd = voidEnd + timing.scatterMs;
  const impactEnd = scatterEnd + timing.impactMs;
  const revealEnd = impactEnd + timing.revealMs;
  const phase = reduced
    ? 'reduced'
    : elapsed < voidEnd
      ? 'void'
      : elapsed < scatterEnd
        ? 'scatter'
        : elapsed < impactEnd
          ? 'impact'
          : elapsed < revealEnd
            ? 'reveal'
            : 'exit';
  const progress = Math.round(fraction * 100);
  const status = progress < 38 ? 'Compiling assets...' : progress < 78 ? 'Securing connection...' : 'Ready.';
  const impactActive = phase === 'impact' && !reduced;
  const timingStyle = {
    '--forge-void-ms': `${timing.voidMs}ms`,
    '--forge-scatter-ms': `${timing.scatterMs}ms`,
    '--forge-impact-ms': `${timing.impactMs}ms`,
    '--forge-reveal-ms': `${timing.revealMs}ms`,
    '--forge-exit-ms': `${timing.exitMs}ms`,
    '--forge-shake-ms': `${FORGE_TIMELINE.shakeMs}ms`,
    '--forge-shockwave-ms': `${FORGE_TIMELINE.shockwaveMs}ms`,
    '--forge-logo-sweep-ms': `${FORGE_TIMELINE.logoSweepMs}ms`,
    '--forge-letter-stagger-ms': `${timing.letterStaggerMs}ms`,
    '--forge-letter-rise-ms': `${timing.letterRiseMs}ms`,
    '--forge-word-sweep-delay-ms': `${timing.wordSweepDelayMs}ms`,
    '--forge-word-sweep-ms': `${timing.wordSweepMs}ms`,
    '--forge-rule-draw-ms': `${timing.ruleDrawMs}ms`,
    '--forge-tagline-fade-ms': `${timing.taglineFadeMs}ms`,
    '--forge-tagline-delay-ms': `${timing.taglineDelayMs}ms`,
    '--forge-fade-ms': `${FORGE_TIMELINE.reducedDurationMs}ms`,
    '--forge-progress-interval-ms': `${FORGE_TIMELINE.progressIntervalMs}ms`,
    '--forge-exit-fade-ms': `${FORGE_TIMELINE.exitFadeMs}ms`,
  } as CSSProperties;

  const renderLetters = (door: 'top' | 'bottom') => (
    wordmark.split('').map((letter, index) => {
      return (
        <span
          className="forge-letter"
          key={`${door}-${index}`}
          style={{
            '--letter-delay': `${index * timing.letterStaggerMs}ms`,
          } as CSSProperties}
        >
          {letter}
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
          exit={{ opacity: 0, transition: { duration: (reduced ? FORGE_TIMELINE.reducedDurationMs : FORGE_TIMELINE.exitFadeMs) / 1000, ease: 'easeOut' } }}
          className={`forge-sequence phase-${phase} ${fast ? 'is-fast' : ''}`}
          style={timingStyle}
          role="status"
          aria-live="off"
          aria-label="TechForge is initializing"
        >
          {!reduced && (
            <>
              <div className="forge-perspective-grid" aria-hidden="true" />
              <div className="forge-heartbeat" aria-hidden="true" />
              <div className="forge-impact-flash" aria-hidden="true" />
              <div className="forge-shockwave" aria-hidden="true" />
              <SparkCanvas active={impactActive} />
            </>
          )}

          <button type="button" className="forge-skip" onClick={handleSkip} aria-label="Skip the TechForge loading sequence">
            Skip <span aria-hidden="true">↗</span>
          </button>

          <div className="forge-logo-composite" aria-label="TechForge logo mark" role="img">
            <LogoPiece corner="top-left" color="#00f0ff" />
            <LogoPiece corner="top-right" color="#7c5cff" />
            <LogoPiece corner="bottom-left" color="#00e5ff" />
            <LogoPiece corner="bottom-right" color="#f5f7fa" />
            <span className="forge-logo-sweep" aria-hidden="true" />
          </div>

          <div className="forge-word-reveal">
            <div className="forge-word-doors" role="img" aria-label={wordmark}>
              <span className="forge-word-door forge-word-top" aria-hidden="true">{renderLetters('top')}</span>
              <span className="forge-word-door forge-word-bottom" aria-hidden="true">{renderLetters('bottom')}</span>
              <span className="forge-word-sweep" aria-hidden="true" />
            </div>
            <span className="forge-reveal-rule" aria-hidden="true" />
            <p className="forge-tagline">Engineering, automated.</p>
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
