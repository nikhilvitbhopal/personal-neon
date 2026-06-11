import clsx from 'clsx';
import type { ReactNode } from 'react';

const glowColors = {
  cyan: 'text-neon-cyan drop-shadow-[0_0_10px_rgba(0,255,255,0.8)]',
  purple: 'text-neon-purple drop-shadow-[0_0_10px_rgba(182,0,255,0.8)]',
  magenta: 'text-neon-magenta drop-shadow-[0_0_10px_rgba(255,0,128,0.8)]',
  green: 'text-neon-green drop-shadow-[0_0_10px_rgba(0,255,65,0.8)]',
  yellow: 'text-neon-yellow drop-shadow-[0_0_10px_rgba(255,255,0,0.8)]'
};

interface GlowTextProps {
  children: ReactNode;
  color?: keyof typeof glowColors;
  className?: string;
}

export function GlowText({ children, color = 'cyan', className }: GlowTextProps) {
  return <span className={clsx(glowColors[color], className)}>{children}</span>;
}
