'use client';

import type { ExtractedTask, Task } from '@/types';

function toTask(extracted: ExtractedTask, source: string): Task {
  return {
    id: crypto.randomUUID(),
    title: extracted.title,
    description: extracted.description,
    priority: extracted.priority,
    category: extracted.category,
    duration: extracted.estimatedDuration,
    deadline: extracted.deadline,
    frequency: extracted.frequency,
    status: 'pending',
    createdAt: new Date().toISOString(),
    extractedFrom: source,
    notes: extracted.notes
  };
}

export function useTaskExtraction() {
  async function extract(command: string) {
    const response = await fetch('/api/extract-tasks', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ command })
    });
    if (!response.ok) throw new Error('Task extraction failed');
    const data = (await response.json()) as { tasks: ExtractedTask[] };
    return data.tasks.map((task) => toTask(task, command));
  }

  return { extract };
}
