'use client';

import { GripVertical } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Task } from '@/types';
import { priorityTone } from '@/utils/constants';

export function TaskCard({ task, onClick }: { task: Task; onClick?: () => void }) {
  return (
    <motion.button
      type="button"
      layout
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.04, boxShadow: `0 0 25px ${priorityTone[task.priority]}88` }}
      className="holographic-shimmer group w-full border bg-black/45 p-3 text-left transition-all duration-300"
      style={{ borderColor: priorityTone[task.priority], boxShadow: `0 0 12px ${priorityTone[task.priority]}33` }}
    >
      <div className="flex items-start gap-2">
        <GripVertical className="mt-1 opacity-40 group-hover:opacity-100" size={14} />
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-display text-sm uppercase text-neon-cyan">{task.title}</h3>
          <p className="mt-1 text-xs text-white/55">{task.duration} min / {task.category}</p>
        </div>
        <span className="text-[10px] uppercase" style={{ color: priorityTone[task.priority] }}>{task.priority}</span>
      </div>
    </motion.button>
  );
}
