import { cn } from '../lib/utils';
import { assetPath } from '../lib/sitePaths';

interface ForgeLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function ForgeLogo({
  className,
  size = 'md',
}: ForgeLogoProps) {
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-10 w-10' : 'h-8 w-8';
  const textSize = size === 'sm' ? 'text-base' : size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className={cn('inline-flex items-center gap-2.5 select-none group', className)}>
      <div
        className={cn(
          'relative flex items-center justify-center overflow-hidden rounded-full border border-emerald-300/25 bg-[#111411] shadow-[0_0_20px_rgba(18,189,104,0.12)] transition-all duration-300 group-hover:border-emerald-300/50 group-hover:shadow-[0_0_26px_rgba(18,189,104,0.24)]',
          iconSize
        )}
      >
        <img src={assetPath('/images/techforge-crest.png')} alt="" className="h-full w-full object-cover" />
      </div>

      <div className="flex flex-col leading-none">
        <span className={cn('techforge-wordmark font-display text-[#F5F7FA]', textSize)}>
          TECHFORGE
        </span>
        <span className="mt-1 font-mono text-[9px] font-medium tracking-[0.16em] text-slate-400">
          Centre for CST
        </span>
      </div>
    </div>
  );
}
