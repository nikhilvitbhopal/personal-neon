'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const bootLines = [
  '>> INITIALIZING NEON SYSTEM...',
  '>> KERNEL LOADED [0x882A7]',
  '>> MEMORY CHECK: 64MB OK',
  '>> LOADING NEURAL DRIVERS...',
  '>> CONNECTING TO GRID...',
  '>> STATUS: OPTIMAL',
  '>> WELCOME OPERATOR.',
];

export function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < bootLines.length) {
        setVisibleLines((prev) => [...prev, bootLines[currentLine]]);
        currentLine++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          setComplete(true);
          setTimeout(onComplete, 1000);
        }, 1000);
      }
    }, 200);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!complete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-neon-black p-4 font-mono text-xs sm:text-base"
        >
          <div className="w-full max-w-2xl space-y-1">
            <div className="mb-4 text-neon-cyan opacity-50">
              <pre className="text-[0.4rem] leading-none sm:text-[0.6rem]">
{`   _  __  ______  ____   _  __
  / |/ / / __/ / / __ \\ / |/ /
 /    / / _// /_/ /_/ //    / 
/_/|_/ /___/___/\\____//_/|_/  `}
              </pre>
            </div>
            {visibleLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-neon-cyan drop-shadow-neon-cyan"
              >
                {line}
              </motion.p>
            ))}
            <motion.div
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="mt-1 h-4 w-2 bg-neon-cyan"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
