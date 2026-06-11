'use client';

import { useTimetableSync } from '@/hooks/useTimetableSync';

export function CalendarSync() {
  useTimetableSync();
  return null;
}
