'use client';

import { useState } from 'react';
import { Hero } from '@/components/Layout/Hero';
import Image from 'next/image';
import { ChatPanel, type ChatMessageModel } from '@/components/AIAssistant/ChatPanel';
import { CommandDisplay } from '@/components/CommandCenter/CommandDisplay';
import { CommandInput } from '@/components/CommandCenter/CommandInput';
import { VoiceInput } from '@/components/CommandCenter/VoiceInput';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { LoadingSpinner } from '@/components/Common/LoadingSpinner';
import { DynamicTimetable } from '@/components/Timetable/DynamicTimetable';
import { DailyMission } from '@/components/MissionPanel/DailyMission';
import { ProductivityStats } from '@/components/Dashboard/ProductivityStats';
import { useNotifications } from '@/hooks/useNotifications';
import { useScheduleOptimization } from '@/hooks/useScheduleOptimization';
import { useTaskExtraction } from '@/hooks/useTaskExtraction';
import { useScheduleStore } from '@/store/scheduleStore';
import { useTaskStore } from '@/store/taskStore';

import { useIsMounted } from '@/hooks/useIsMounted';

export default function HomePage() {
  const isMounted = useIsMounted();
  const [history, setHistory] = useState<string[]>([]);
  const [messages, setMessages] = useState<ChatMessageModel[]>([
    { id: 'boot', role: 'system', content: 'NEON GAMING LINK ESTABLISHED. Level 1 Operator initialized.', createdAt: new Date().toISOString() }
  ]);
  const [isProcessing, setProcessing] = useState(false);
  const tasks = useTaskStore((state) => state.tasks);
  const addTasks = useTaskStore((state) => state.addTasks);
  const setSchedule = useScheduleStore((state) => state.setSchedule);
  const { extract } = useTaskExtraction();
  const { optimize } = useScheduleOptimization();
  const { notify } = useNotifications();

  async function runCommand(command: string) {
    setProcessing(true);
    setHistory((current) => [command, ...current].slice(0, 5));
    setMessages((current) => [...current, { id: crypto.randomUUID(), role: 'user', content: command, createdAt: new Date().toISOString() }]);
    try {
      const extracted = await extract(command);
      addTasks(extracted);
      setMessages((current) => [
        ...current,
        {
          id: crypto.randomUUID(),
          role: 'system',
          content: extracted.length ? `SUCCESS: +${extracted.length * 10} XP. Found ${extracted.length} mission objectives.` : 'No new XP. No tasks detected.',
          createdAt: new Date().toISOString()
        }
      ]);
      if (extracted.length) notify('success', 'Mission updated', `${extracted.length} units detected.`);
    } catch (error) {
      notify('alert', 'Link error', 'Extraction offline.');
    } finally {
      setProcessing(false);
    }
  }

  async function runOptimization() {
    setProcessing(true);
    try {
      const result = await optimize(tasks);
      setSchedule(result.schedule, result.conflicts);
      notify('optimization', 'Route synced', 'Temporal realign active.');
    } catch (error) {
      notify('alert', 'Glitch', 'Optimization fail.');
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="w-full flex flex-col gap-32 pb-48">
      {/* 1. Hero Module - The Game Entry */}
      <Hero />

      {/* 2. System Intelligence - Overview before the controls */}
      <div className="max-w-[1700px] mx-auto w-full px-8 lg:px-12 -mt-24 relative z-20">
         <div className="grid gap-8 lg:grid-cols-4">
            <div className="lg:col-span-1">
               <DailyMission />
            </div>
            <div className="lg:col-span-3">
               <ProductivityStats />
            </div>
         </div>
      </div>

      {/* 3. Main Operational Terminal (Command Core) */}
      <div id="main-terminal" className="max-w-[1700px] mx-auto w-full px-8 lg:px-12">
        <div className="flex items-center gap-6 mb-12">
           <div className="h-0.5 flex-1 bg-neon-magenta/20 shadow-neon-magenta" />
           <h2 className="font-display text-4xl uppercase tracking-[0.5em] text-white">Operational Node</h2>
           <div className="h-0.5 flex-1 bg-neon-magenta/20 shadow-neon-magenta" />
        </div>
        
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Main Control Panel */}
          <div className="lg:col-span-12 xl:col-span-8">
            <GlassPanel variant="magenta" className="p-10 lg:p-16 shadow-neon-glow-lg border-2 border-neon-magenta/40">
              <div className="py-20 grid place-items-center bg-black/20 border border-white/5 shadow-inner">
                 <VoiceInput onCommand={runCommand} isProcessing={isProcessing} />
              </div>

              <div className="mt-16 pt-10 border-t-2 border-neon-magenta/30">
                <CommandInput onCommand={runCommand} isProcessing={isProcessing} />
                {isProcessing && <div className="mt-6 font-mono text-xs text-neon-yellow flex items-center gap-3 animate-pulse">
                   <LoadingSpinner /> ANALYZING NEURAL STREAM...
                </div>}
              </div>
            </GlassPanel>
          </div>

          {/* Side-Channel Intelligence */}
          <div className="lg:col-span-12 xl:col-span-4 h-full">
             <ChatPanel 
               messages={messages} 
               onOptimize={runOptimization} 
               canOptimize={tasks.length > 0 && !isProcessing} 
               isTyping={isProcessing} 
             />
          </div>
        </div>
      </div>

      {/* 4. Temporal Grid */}
      <div className="max-w-[1700px] mx-auto w-full px-8 lg:px-12">
         <DynamicTimetable />
      </div>

      {/* 5. Historical Archive & Neural Gallery */}
      <div className="max-w-[1700px] mx-auto w-full px-8 lg:px-12 space-y-12">
         <div className="flex items-center gap-6">
            <h2 className="font-display text-3xl uppercase tracking-[0.4em] text-white">Neural Archive</h2>
            <div className="h-px flex-1 bg-gradient-to-r from-neon-magenta/20 to-transparent" />
         </div>
         
         <div className="grid gap-8 md:grid-cols-3">
            {[
              { src: '/cityscape.png', label: 'Sector 7 Diagnostics' },
              { src: '/tech.png', label: 'Hardware Link Acknowledge' },
              { src: '/streets.png', label: 'Street Level Sync' },
            ].map((img, i) => (
              <div key={i} className="group relative overflow-hidden border-2 border-white/5 bg-black/40 p-2 transition-all hover:border-neon-magenta shadow-lg">
                 <div className="relative aspect-video overflow-hidden">
                    <Image 
                      src={img.src} 
                      alt={img.label} 
                      fill 
                      className="object-cover transition-transform duration-700 group-hover:scale-110 saturate-[1.2]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                 </div>
                 <div className="mt-4 flex items-center justify-between font-mono text-[9px] uppercase tracking-widest text-white/40">
                    <span className="flex items-center gap-2">
                       <span className="h-1.5 w-1.5 bg-neon-magenta animate-pulse" />
                       {img.label}
                    </span>
                    <span>0x{isMounted ? Math.random().toString(16).substring(2, 6).toUpperCase() : 'CODE'}</span>
                 </div>
              </div>
            ))}
         </div>
         
         <CommandDisplay history={history} />
      </div>

      {/* Aesthetic Footer Detail */}
      <div className="max-w-[1700px] mx-auto w-full px-12 opacity-30">
         <div className="h-1 bg-gradient-to-r from-transparent via-neon-magenta to-transparent w-full shadow-neon-magenta" />
      </div>
    </div>
  );
}
