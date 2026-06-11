'use client';

import { useTaskStore } from '@/store/taskStore';
import { useScheduleStore } from '@/store/scheduleStore';

export function StatusBar() {
  const taskCount = useTaskStore((state) => state.tasks.length);
  const slotsCount = useScheduleStore((state) => state.slots.length);

  return (
    <footer className="fixed bottom-0 left-0 z-50 w-full border-t border-neon-magenta/20 bg-neon-black/95 px-8 py-2.5 backdrop-blur-3xl">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.4em] text-neon-magenta/70">
        <div className="flex items-center gap-8">
          <span className="flex items-center gap-3">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-green" />
            </span>
            Neural Link: Stable
          </span>
          <span className="hidden lg:inline border-l border-white/10 pl-8">
             Registered Objectives: {taskCount.toString().padStart(2, '0')}
          </span>
          <span className="hidden lg:inline border-l border-white/10 pl-8">
             Temporal Nodes: {slotsCount.toString().padStart(2, '0')}
          </span>
        </div>
        <div className="flex items-center gap-8">
           <span className="hidden md:inline bg-white/5 px-2 py-0.5">X-SEC: 0x3F_A0_11</span>
           <span className="text-neon-magenta/40 border-l border-white/10 pl-8 tracking-tighter italic">NEON_NEURAL_OS_V7.2_FINAL</span>
        </div>
      </div>
    </footer>
  );
}
