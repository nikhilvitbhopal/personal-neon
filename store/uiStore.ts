'use client';

import { create } from 'zustand';
import type { NeonNotification, Task } from '@/types';

interface UIState {
  isMicActive: boolean;
  isLoading: boolean;
  showTaskModal: boolean;
  selectedTask?: Task;
  notifications: NeonNotification[];
  setMicActive: (active: boolean) => void;
  setLoading: (loading: boolean) => void;
  openTaskModal: (task?: Task) => void;
  closeTaskModal: () => void;
  pushNotification: (notification: Omit<NeonNotification, 'id' | 'createdAt' | 'read'>) => void;
  markRead: (id: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  isMicActive: false,
  isLoading: false,
  showTaskModal: false,
  notifications: [],
  setMicActive: (active) => set({ isMicActive: active }),
  setLoading: (loading) => set({ isLoading: loading }),
  openTaskModal: (task) => set({ showTaskModal: true, selectedTask: task }),
  closeTaskModal: () => set({ showTaskModal: false, selectedTask: undefined }),
  pushNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          ...notification,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
          read: false
        },
        ...state.notifications
      ].slice(0, 20)
    })),
  markRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === id ? { ...notification, read: true } : notification
      )
    }))
}));
