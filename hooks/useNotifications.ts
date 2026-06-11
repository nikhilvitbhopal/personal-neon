'use client';

import toast from 'react-hot-toast';
import { useUIStore } from '@/store/uiStore';
import type { NotificationType } from '@/types';

export function useNotifications() {
  const pushNotification = useUIStore((state) => state.pushNotification);

  function notify(type: NotificationType, title: string, message: string) {
    pushNotification({ type, title, message });
    toast(message, {
      id: `${title}-${message}`,
      style: {
        background: 'rgba(10, 14, 39, .92)',
        border: `1px solid ${type === 'alert' ? '#ff0080' : type === 'warning' ? '#ffff00' : '#00ffff'}`,
        color: '#00ffff',
        boxShadow: '0 0 24px rgba(0, 255, 255, .35)',
        fontFamily: 'monospace'
      }
    });
  }

  return { notify };
}
