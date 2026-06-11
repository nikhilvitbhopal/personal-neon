'use client';

import clsx from 'clsx';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface NeonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  tone?: 'cyan' | 'magenta' | 'green' | 'yellow';
}

const tones = {
  cyan: 'border-neon-cyan text-neon-cyan shadow-neon-cyan hover:bg-neon-cyan/15',
  magenta: 'border-neon-magenta text-neon-magenta shadow-neon-magenta hover:bg-neon-magenta/15',
  green: 'border-neon-green text-neon-green hover:bg-neon-green/15',
  yellow: 'border-neon-yellow text-neon-yellow hover:bg-neon-yellow/15'
};

export function NeonButton({ children, className, tone = 'cyan', ...props }: NeonButtonProps) {
  return (
    <button
      className={clsx(
        'holographic-shimmer inline-flex min-h-11 items-center justify-center gap-2 border bg-black/45 px-4 py-2 font-display text-xs uppercase tracking-[0.18em] transition duration-300 hover:scale-[1.03] focus:outline-none focus:ring-2 focus:ring-neon-cyan disabled:cursor-not-allowed disabled:opacity-40',
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
