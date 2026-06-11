export type TaskPriority = 'urgent' | 'high' | 'normal' | 'low';
export type TaskStatus = 'pending' | 'in-progress' | 'completed';
export type TaskFrequency = 'daily' | 'weekly' | 'none';

export interface ScheduledTime {
  start: string;
  end: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  category: 'work' | 'study' | 'health' | 'personal';
  duration: number;
  deadline?: string | null;
  frequency?: TaskFrequency;
  status: TaskStatus;
  scheduledTime?: ScheduledTime;
  createdAt: string;
  extractedFrom?: string;
  notes?: string;
}

export interface ExtractedTask {
  title: string;
  description: string;
  priority: TaskPriority;
  category: Task['category'];
  estimatedDuration: number;
  deadline: string | null;
  frequency: TaskFrequency;
  notes: string;
}
