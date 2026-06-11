'use client';

import { useEffect } from 'react';
import { useScheduleStore } from '@/store/scheduleStore';
import { useTaskStore } from '@/store/taskStore';

export function useTimetableSync() {
  const tasks = useTaskStore((state) => state.tasks);
  const slots = useScheduleStore((state) => state.slots);
  const updateTask = useTaskStore((state) => state.updateTask);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      slots.forEach((slot) => {
        const task = tasks.find((candidate) => candidate.id === slot.taskId);
        if (task && (task.scheduledTime?.start !== slot.startTime || task.scheduledTime?.end !== slot.endTime)) {
          updateTask(task.id, { 
            scheduledTime: { start: slot.startTime, end: slot.endTime } 
          });
        }
      });
    }, 500);

    return () => window.clearTimeout(timer);
  }, [slots, tasks]); // Removed updateTask from deps if it comes from zustand (it's stable)
}
