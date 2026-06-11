'use client';

import { motion } from 'framer-motion';

export function VoiceWaveform() {
  return (
    <div className="flex h-16 items-center justify-center gap-2">
      {[...Array(16)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            height: [12, Math.random() * 48 + 12, 12],
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 0.4 + Math.random() * 0.4,
            ease: "easeInOut",
          }}
          className="w-1.5 bg-neon-magenta shadow-[0_0_10px_#ff0080]"
        />
      ))}
    </div>
  );
}
