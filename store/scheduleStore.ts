'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { TimeSlot } from '@/types';

interface ScheduleState {
  slots: TimeSlot[];
  conflicts: string[];
  setSchedule: (slots: TimeSlot[], conflicts?: string[]) => void;
  moveSlot: (id: string, startTime: string, endTime: string) => void;
  removeSlot: (taskId: string) => void;
}

export const useScheduleStore = create<ScheduleState>()(
  persist(
    (set) => ({
      slots: [],
      conflicts: [],
      setSchedule: (slots, conflicts = []) => set({ slots, conflicts }),
      moveSlot: (id, startTime, endTime) =>
        set((state) => ({
          slots: state.slots.map((slot) => (slot.id === id ? { ...slot, startTime, endTime } : slot))
        })),
      removeSlot: (taskId) => set((state) => ({ slots: state.slots.filter((slot) => slot.taskId !== taskId) }))
    }),
    { name: 'neon-schedule' }
  )
);
