import type { NeonNotification } from '@/types';

export function NotificationAlert({ notification }: { notification: NeonNotification }) {
  return (
    <div className="border border-neon-cyan/35 bg-black/70 p-3 font-mono text-xs shadow-neon-cyan">
      <p className="font-display uppercase text-neon-cyan">{notification.title}</p>
      <p className="mt-1 text-white/65">{notification.message}</p>
    </div>
  );
}
