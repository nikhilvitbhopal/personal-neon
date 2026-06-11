import type { TaskPriority } from '@/types';

export const priorityTone: Record<TaskPriority, string> = {
  urgent: '#ff0080',
  high: '#ff6600',
  normal: '#00ffff',
  low: '#00ff41'
};

export const timeSections = [
  { label: 'Morning', range: '05:00 - 11:00', startHour: 5 },
  { label: 'Afternoon', range: '12:00 - 17:00', startHour: 12 },
  { label: 'Evening', range: '18:00 - 21:00', startHour: 18 },
  { label: 'Night', range: '22:00 - 04:00', startHour: 22 }
] as const;

export const sampleCommands = [
  'Study DSA for 2 hours every day',
  'Finish math assignment before Friday',
  'Go to the gym four times this week',
  'Call my sister tomorrow evening'
];
