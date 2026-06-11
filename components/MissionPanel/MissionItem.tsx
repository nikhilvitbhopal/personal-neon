'use client';

import { Check, Zap } from 'lucide-react';
import type { Task } from '@/types';
import { useTaskStore } from '@/store/taskStore';
import { clsx } from 'clsx';

export function MissionItem({ task }: { task: Task }) {
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const completed = task.status === 'completed';

  return (
    <button 
      type="button" 
      onClick={() => toggleTask(task.id)} 
      className="group relative flex w-full items-center gap-4 border border-neon-magenta/20 bg-black/60 p-4 text-left transition-all hover:translate-x-1 hover:border-neon-magenta shadow-inner mb-3 overflow-hidden"
    >
      <div className={clsx(
        "flex h-8 w-8 items-center justify-center border-2 transition-all",
        completed ? "border-neon-green bg-neon-green/20 text-neon-green shadow-neon-green" : "border-white/20 text-transparent hover:border-neon-magenta"
      )}>
        <Check size={20} strokeWidth={4} />
      </div>

      <div className="min-w-0 flex-1">
        <span className={clsx(
          'block truncate font-display text-base uppercase tracking-wider transition-all',
          completed ? 'text-white/30 line-through' : 'text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]'
        )}>
          {task.title}
        </span>
        <div className="flex items-center gap-4 mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">
           <span className="flex items-center gap-1"><Zap size={10} className="text-neon-yellow" strokeWidth={3} /> {task.priority}</span>
           <span className="border-l border-white/10 pl-4">{task.duration}M RUNTIME</span>
        </div>
      </div>

      <div className={clsx(
        "h-1 w-8 transition-all duration-500",
        completed ? "bg-neon-green" : "bg-neon-magenta opacity-30"
      )} />
      
      {/* Gaming Hover Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-10 bg-gradient-to-r from-neon-magenta to-transparent transition-opacity" />
    </button>
  );
}
