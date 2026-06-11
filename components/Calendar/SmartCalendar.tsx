'use client';

import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import dynamic from 'next/dynamic';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { useTaskStore } from '@/store/taskStore';
import { priorityTone } from '@/utils/constants';

const FullCalendar = dynamic(() => import('@fullcalendar/react'), { ssr: false });

export function SmartCalendar() {
  const tasks = useTaskStore((state) => state.tasks);
  const updateTask = useTaskStore((state) => state.updateTask);
  const events = tasks
    .filter((task) => task.scheduledTime)
    .map((task) => ({
      id: task.id,
      title: task.title,
      start: task.scheduledTime?.start,
      end: task.scheduledTime?.end,
      backgroundColor: priorityTone[task.priority],
      borderColor: priorityTone[task.priority],
      textColor: '#0a0e27'
    }));

  return (
    <GlassPanel className="calendar-surface">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="dayGridMonth"
        headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek' }}
        editable
        selectable
        height="auto"
        events={events}
        eventDrop={(info) => {
          const end = info.event.end ?? new Date(info.event.start!.getTime() + 60 * 60 * 1000);
          updateTask(info.event.id, { scheduledTime: { start: info.event.start!.toISOString(), end: end.toISOString() } });
        }}
      />
    </GlassPanel>
  );
}
