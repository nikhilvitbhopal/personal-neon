export interface TimeSlot {
  id: string;
  startTime: string;
  endTime: string;
  taskId: string;
  category: string;
}

export interface ScheduleResult {
  schedule: TimeSlot[];
  conflicts: string[];
  explanations: string[];
}
