'use client';

import { useMemo } from 'react';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { useTaskStore } from '@/store/taskStore';

export function UpcomingDeadlines() {
  const allTasks = useTaskStore((state) => state.tasks);
  const tasks = useMemo(() => allTasks.filter((task) => task.deadline).slice(0, 4), [allTasks]);
  
  return (
    <GlassPanel variant="magenta">
      <h2 className="mb-4 font-display text-sm uppercase tracking-[0.2em] text-neon-yellow">Upcoming Deadlines</h2>
      <div className="space-y-3">
        {tasks.length ? tasks.map((task) => (
          <div key={task.id} className="flex justify-between border-b border-neon-cyan/10 pb-2 font-mono text-[11px] tracking-wider">
            <span className="text-neon-cyan/80">{task.title}</span>
            <span className="text-neon-yellow">{task.deadline}</span>
          </div>
        )) : <p className="font-mono text-[11px] text-white/30 italic">No deadline pressure detected.</p>}
      </div>
    </GlassPanel>
  );
}
