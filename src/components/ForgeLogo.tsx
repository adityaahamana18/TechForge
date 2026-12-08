import { cn } from '../lib/utils';

interface ForgeLogoProps {
  className?: string;
  showSubtext?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function ForgeLogo({
  className,
  showSubtext = false,
  size = 'md',
}: ForgeLogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none group', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-[#121628] to-[#080a12] shadow-[0_0_20px_rgba(59,130,246,0.16)] transition-all duration-300 group-hover:border-blue-400/40 group-hover:shadow-[0_0_26px_rgba(59,130,246,0.3)]',
          iconSize
        )}
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          aria-hidden="true"
        >
          <path
            d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
            stroke="url(#forge-hex-stroke)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11 13.5H25L22.8 17.5H15.5V20.2H21.2L19.2 24H15.5V27.5H11V13.5Z"
            fill="url(#forge-mark-fill)"
          />
          <circle cx="24.5" cy="24" r="1.75" fill="#22d3ee" />
          <defs>
            <linearGradient
              id="forge-hex-stroke"
              x1="5"
              y1="3"
              x2="31"
              y2="33"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#38bdf8" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="#3b82f6" stopOpacity="0.6" />
              <stop offset="1" stopColor="#8b5cf6" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient
              id="forge-mark-fill"
              x1="11"
              y1="13.5"
              x2="25"
              y2="27.5"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="#f8fafc" />
              <stop offset="0.55" stopColor="#93c5fd" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display font-bold tracking-[0.14em] text-white transition-colors',
            textSize
          )}
        >
          TECH<span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">FORGE</span>
        </span>
        {showSubtext && (
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.24em] text-slate-400">
            MITS // GWALIOR
          </span>
        )}
      </div>
    </div>
  );
}
