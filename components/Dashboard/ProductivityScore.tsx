'use client';

import { motion } from 'framer-motion';

export function ProductivityScore({ value }: { value: number }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="grid place-items-center">
      <div className="relative h-32 w-32">
        <svg className="h-full w-full rotate-[-90deg]">
          {/* Background Track */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="rgba(0, 255, 255, 0.1)"
            strokeWidth="8"
          />
          {/* Progress Circle */}
          <motion.circle
            cx="64"
            cy="64"
            r={radius}
            fill="transparent"
            stroke="#ff0080"
            strokeWidth="10"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 2, ease: "circOut" }}
            style={{ filter: 'drop-shadow(0 0 15px #ff0080)' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-4xl text-white drop-shadow-[0_0_10px_#ff0080] italic">{value}%</span>
        </div>
      </div>
      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.4em] text-neon-magenta animate-pulse italic">Neural Sync Ratio</p>
    </div>
  );
}
