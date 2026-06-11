export type NotificationType = 'alert' | 'success' | 'warning' | 'optimization' | 'achievement';

export interface NeonNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
}
