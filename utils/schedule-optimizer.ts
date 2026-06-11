import { addMinutesIso, isoAtHour } from '@/utils/date-utils';
import type { ScheduleResult, Task, TimeSlot } from '@/types';

const priorityWeight: Record<Task['priority'], number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3
};

export function optimizeSchedule(tasks: Task[]): ScheduleResult {
  const sorted = [...tasks]
    .filter((task) => task.status !== 'completed')
    .sort((a, b) => priorityWeight[a.priority] - priorityWeight[b.priority] || a.duration - b.duration);

  const schedule: TimeSlot[] = [];
  const conflicts: string[] = [];
  const explanations: string[] = [];
  let cursor = isoAtHour(9);

  sorted.forEach((task, index) => {
    if (index > 0 && index % 2 === 0) {
      cursor = addMinutesIso(cursor, 15);
      explanations.push('Inserted a 15 minute recovery interval after a focus block.');
    }

    const endTime = addMinutesIso(cursor, task.duration);
    schedule.push({
      id: `slot-${task.id}`,
      taskId: task.id,
      startTime: cursor,
      endTime,
      category: task.category
    });
    explanations.push(`${task.title} placed by ${task.priority} priority and ${task.duration} minute duration.`);
    cursor = endTime;
  });

  return { schedule, conflicts, explanations };
}
