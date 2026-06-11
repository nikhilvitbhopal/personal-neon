'use client';

import type { ScheduleResult, Task } from '@/types';

export function useScheduleOptimization() {
  async function optimize(tasks: Task[]) {
    const response = await fetch('/api/generate-schedule', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasks })
    });
    if (!response.ok) throw new Error('Schedule optimization failed');
    return (await response.json()) as ScheduleResult;
  }

  return { optimize };
}
