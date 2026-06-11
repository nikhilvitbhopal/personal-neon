import clsx from 'clsx';
import type { ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  as?: 'section' | 'div' | 'aside' | 'article';
  variant?: 'cyan' | 'magenta';
}

export function GlassPanel({ children, className, as: Component = 'section', variant = 'magenta' }: GlassPanelProps) {
  const styles = {
    cyan: 'border-neon-cyan/30 shadow-neon-cyan/30 hover:border-neon-cyan/60',
    magenta: 'border-neon-magenta/40 shadow-neon-magenta/20 hover:border-neon-magenta/70'
  };

  return (
    <Component
      className={clsx(
        'relative bg-black/70 p-4 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] backdrop-blur-3xl transition-all duration-500 sm:p-8 border-l border-t',
        styles[variant],
        className
      )}
    >
      {/* Sci-Fi Decorative Corners */}
      <div className={clsx('absolute top-0 right-0 h-4 w-4 border-r-2 border-t-2 opacity-50', variant === 'magenta' ? 'border-neon-magenta shadow-[0_0_8px_#ff0080]' : 'border-neon-cyan shadow-neon-cyan')} />
      <div className={clsx('absolute bottom-0 left-0 h-4 w-4 border-l-2 border-b-2 opacity-50', variant === 'magenta' ? 'border-neon-magenta shadow-[0_0_8px_#ff0080]' : 'border-neon-cyan shadow-neon-cyan')} />
      
      {/* Internal Grid Background Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] bg-repeat" />
      
      <div className="relative z-10">
        {children}
      </div>
    </Component>
  );
}
