'use client';

import { Plus } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { NeonButton } from '@/components/Common/NeonButton';
import { MissionItem } from '@/components/MissionPanel/MissionItem';
import { MissionProgress } from '@/components/MissionPanel/MissionProgress';
import { useTaskStore } from '@/store/taskStore';
import { useUserStore } from '@/store/userStore';

export function DailyMission() {
  const allTasks = useTaskStore((state) => state.tasks);
  const operatorName = useUserStore((state) => state.operatorName);
  
  const tasks = useMemo(() => allTasks.slice(0, 5), [allTasks]);
  const completed = useMemo(() => tasks.filter((task) => task.status === 'completed').length, [tasks]);
  const progress = useMemo(() => (tasks.length ? Math.round((completed / tasks.length) * 100) : 0), [tasks, completed]);
  
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hours = new Date().getHours();
    setGreeting(hours < 12 ? 'GOOD MORNING' : hours < 18 ? 'GOOD AFTERNOON' : 'GOOD EVENING');
  }, []);

  return (
    <GlassPanel variant="magenta" className="shadow-neon-glow-purple">
      <div className="mb-6 flex items-start justify-between gap-3 border-b border-neon-magenta/20 pb-4">
        <div>
          <h2 className="font-display text-lg uppercase tracking-[0.2em] text-neon-magenta drop-shadow-[0_0_8px_#ff0080]">{greeting} {operatorName}</h2>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 italic">Active Neural Objectives</p>
        </div>
        <NeonButton tone="magenta" type="button" className="h-12 w-12 rounded-none p-0 shadow-neon-glow-purple" aria-label="Add quick task">
          <Plus size={20} />
        </NeonButton>
      </div>
      <MissionProgress value={progress} />
      <div className="mt-4 space-y-2">
        {tasks.length ? tasks.map((task) => <MissionItem key={task.id} task={task} />) : <div className="border border-dashed border-neon-cyan/25 p-5 text-center font-mono text-xs text-neon-cyan/45">NO OBJECTIVES LOADED</div>}
      </div>
    </GlassPanel>
  );
}
