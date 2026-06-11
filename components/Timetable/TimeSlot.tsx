import type { Task, TimeSlot as TimeSlotModel } from '@/types';
import { formatClock } from '@/utils/date-utils';
import { TaskCard } from '@/components/Timetable/TaskCard';

export function TimeSlot({ slot, task }: { slot: TimeSlotModel; task?: Task }) {
  return (
    <div className="min-h-28 border border-neon-cyan/20 bg-black/25 p-2">
      <div className="mb-2 font-mono text-[11px] text-neon-cyan/60">{formatClock(slot.startTime)} - {formatClock(slot.endTime)}</div>
      {task ? <TaskCard task={task} /> : <div className="grid h-16 place-items-center border border-dashed border-neon-cyan/15 text-xs text-neon-cyan/25">OPEN SLOT</div>}
    </div>
  );
}
