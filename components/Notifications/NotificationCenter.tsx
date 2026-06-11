'use client';

import { useMemo } from 'react';
import { NotificationAlert } from '@/components/Notifications/NotificationAlert';
import { useUIStore } from '@/store/uiStore';

export function NotificationCenter() {
  const allNotifications = useUIStore((state) => state.notifications);
  const notifications = useMemo(() => allNotifications.slice(0, 3), [allNotifications]);
  
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-40 hidden w-80 space-y-2 lg:block">
      {notifications.map((notification) => <NotificationAlert key={notification.id} notification={notification} />)}
    </div>
  );
}
