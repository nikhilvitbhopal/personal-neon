'use client';

import { Counter } from '@/components/Common/Counter';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { ProductivityScore } from '@/components/Dashboard/ProductivityScore';
import { useTaskStore } from '@/store/taskStore';

export function ProductivityStats() {
  const tasks = useTaskStore((state) => state.tasks);
  const completed = tasks.filter((task) => task.status === 'completed').length;
  const focusHours = Math.round(tasks.reduce((total, task) => total + task.duration, 0) / 60);
  const score = tasks.length ? Math.round((completed / tasks.length) * 100) : 88;

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <GlassPanel variant="magenta" className="flex flex-col items-center text-center py-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-green mb-4">Missions Logged</span>
        <div className="font-display text-6xl text-neon-green drop-shadow-[0_0_15px_#00ff41]">
          <Counter value={completed} />
        </div>
      </GlassPanel>
      
      <GlassPanel variant="magenta" className="flex flex-col items-center text-center py-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-neon-cyan mb-4">Neural Runtime</span>
        <div className="font-display text-6xl text-neon-cyan drop-shadow-[0_0_15px_#00ffff]">
          <Counter value={focusHours} />
          <span className="text-xl ml-2 tracking-tighter opacity-50">HRS</span>
        </div>
      </GlassPanel>

      <GlassPanel variant="magenta" className="flex flex-col items-center text-center">
        <ProductivityScore value={score} />
      </GlassPanel>
    </div>
  );
}
