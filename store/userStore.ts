'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UserState {
  operatorName: string;
  peakHours: [number, number];
  setOperatorName: (name: string) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      operatorName: 'OPERATOR',
      peakHours: [9, 12],
      setOperatorName: (name) => set({ operatorName: name.toUpperCase() || 'OPERATOR' })
    }),
    { name: 'neon-user' }
  )
);
