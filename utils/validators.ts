import type { ExtractedTask } from '@/types';

const priorities = ['urgent', 'high', 'normal', 'low'];
const categories = ['work', 'study', 'health', 'personal'];
const frequencies = ['daily', 'weekly', 'none'];

export function isExtractedTask(value: unknown): value is ExtractedTask {
  if (!value || typeof value !== 'object') return false;
  const task = value as Record<string, unknown>;
  return (
    typeof task.title === 'string' &&
    typeof task.description === 'string' &&
    typeof task.estimatedDuration === 'number' &&
    priorities.includes(String(task.priority)) &&
    categories.includes(String(task.category)) &&
    frequencies.includes(String(task.frequency)) &&
    (task.deadline === null || typeof task.deadline === 'string') &&
    typeof task.notes === 'string'
  );
}
