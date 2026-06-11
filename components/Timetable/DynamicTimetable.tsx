'use client';

import { GlassPanel } from '@/components/Common/GlassPanel';
import { TimeSlot } from '@/components/Timetable/TimeSlot';
import { useIsMounted } from '@/hooks/useIsMounted';
import { useScheduleStore } from '@/store/scheduleStore';
import { useTaskStore } from '@/store/taskStore';
import { timeSections } from '@/utils/constants';

export function DynamicTimetable() {
  const tasks = useTaskStore((state) => state.tasks);
  const slots = useScheduleStore((state) => state.slots);
  const isMounted = useIsMounted();

  if (!isMounted) return null;

  return (
    <GlassPanel variant="magenta" className="overflow-hidden shadow-neon-glow-lg border-2 border-neon-magenta/40 p-8 lg:p-12">
      <div className="mb-10 flex items-center justify-between gap-6 border-b-2 border-neon-magenta/20 pb-8">
        <div>
           <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-neon-magenta mb-2">Temporal Node Schedule</p>
           <h3 className="font-display text-4xl uppercase tracking-tighter text-white">Timeline</h3>
        </div>
        <div className="flex gap-4">
           {['REALIGN', 'WIPE'].map(btn => (
             <button key={btn} className="px-6 py-2 border border-white/20 font-mono text-[10px] uppercase tracking-widest hover:border-neon-magenta hover:text-neon-magenta hover:shadow-neon-magenta transition-all">
               {btn}
             </button>
           ))}
           <span className="flex items-center font-mono text-[11px] text-neon-green bg-neon-green/10 px-4 py-2 border border-neon-green/30 shadow-[0_0_10px_rgba(0,255,0,0.2)]">
              {slots.length} NODES_SYNCED
           </span>
        </div>
      </div>

      <div className="grid gap-6 overflow-x-auto md:grid-cols-2 xl:grid-cols-4 custom-scrollbar">
        {timeSections.map((section) => {
          const sectionSlots = slots.filter((slot) => {
            const hour = new Date(slot.startTime).getHours();
            return (hour >= section.startHour && hour < section.startHour + 6) || (section.label === 'Night' && (hour >= 22 || hour < 4));
          });
          
          return (
            <section key={section.label} className="min-w-[280px] border border-white/5 bg-black/40 p-5 group transition-all hover:border-neon-magenta/30 hover:bg-neon-magenta/5">
              <div className="mb-6 flex justify-between items-start">
                <div>
                   <h3 className="font-display text-lg uppercase tracking-[0.2em] text-white/90 group-hover:text-neon-magenta transition-colors">{section.label}</h3>
                   <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest">{section.range}</p>
                </div>
                <div className="h-2 w-2 rounded-full bg-neon-magenta animate-pulse shadow-neon-magenta" />
              </div>
              
              <div className="space-y-3">
                {sectionSlots.length > 0 ? (
                  sectionSlots.slice(0, 5).map((slot) => (
                    <div key={slot.id} className="border-l-2 border-transparent hover:border-neon-magenta transition-all">
                       <TimeSlot slot={slot} task={tasks.find((t) => t.id === slot.taskId)} />
                    </div>
                  ))
                ) : (
                  <div className="border border-dashed border-white/10 p-10 text-center flex flex-col items-center gap-2">
                    <span className="font-mono text-[9px] text-white/20 uppercase tracking-[0.4em]">Node Idle</span>
                    <div className="h-0.5 w-8 bg-white/10" />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </GlassPanel>
  );
}
