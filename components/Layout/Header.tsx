'use client';

import { Bell, Cpu, Menu, Zap } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { GlowText } from '@/components/Common/GlowText';
import { useUIStore } from '@/store/uiStore';
import { useTaskStore } from '@/store/taskStore';

export function Header() {
  const [time, setTime] = useState('');
  const unread = useUIStore((state) => state.notifications.filter((item) => !item.read).length);
  const tasks = useTaskStore((state) => state.tasks);
  const completedCount = tasks.filter(t => t.status === 'completed').length;
  
  const level = Math.floor(completedCount / 5) + 1;
  const xp = (completedCount % 5) * 20;

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    tick();
    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-neon-magenta/30 bg-neon-black/95 px-8 py-5 backdrop-blur-3xl shadow-neon-glow-lg">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-5 font-display group shrink-0">
          <div className="relative h-14 w-14 border-2 border-neon-magenta p-1 group-hover:rotate-90 transition-transform duration-500 shadow-neon-magenta">
             <div className="h-full w-full border border-neon-magenta flex items-center justify-center text-neon-magenta">
                <Cpu size={28} />
             </div>
          </div>
          <div className="leading-none">
            <GlowText className="block text-3xl font-black tracking-tighter text-neon-magenta italic">NEON OS</GlowText>
            <span className="text-[10px] uppercase tracking-[0.6em] text-white/50">Gaming Console v1.0</span>
          </div>
        </Link>

        {/* GAMING XP SYSTEM */}
        <div className="hidden lg:flex items-center gap-10 flex-1 justify-center max-w-2xl px-12">
            <div className="flex items-center gap-4 shrink-0">
                <span className="font-display text-xs text-neon-magenta tracking-widest italic">LVL.{level}</span>
                <div className="relative h-3 w-48 bg-black/60 border border-neon-magenta/30">
                   <motion.div 
                     initial={{ width: 0 }}
                     animate={{ width: `${xp}%` }}
                     className="h-full bg-neon-magenta shadow-[0_0_15px_#ff0080]" 
                   />
                   <span className="absolute -top-4 right-0 font-mono text-[9px] text-neon-magenta/60">XP {xp}/100</span>
                </div>
            </div>
            <nav className="flex items-center gap-8 border-l border-white/10 pl-10">
              {[
                { label: 'Core', href: '/' },
                { label: 'Mission', href: '/dashboard' },
                { label: 'Timeline', href: '/calendar' },
                { label: 'Analytics', href: '/analytics' },
              ].map((link) => (
                <Link 
                  key={link.label} 
                  href={link.href} 
                  className="font-display text-[11px] uppercase tracking-[0.4em] text-white/40 hover:text-neon-magenta hover:drop-shadow-[0_0_10px_#ff0080] transition-all"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
        </div>

        <div className="flex items-center gap-6 shrink-0">
          <div className="hidden sm:flex flex-col items-end gap-1 border-r border-white/10 pr-6 mr-2">
             <div className="font-display text-lg text-neon-magenta drop-shadow-neon-magenta tracking-widest">
               {time || '00:00:00'}
             </div>
             <span className="text-[9px] font-mono text-neon-green animate-pulse">UPLINK_READY</span>
          </div>
          <button className="group relative h-14 w-14 border-2 border-neon-magenta/40 text-neon-magenta hover:bg-neon-magenta hover:text-white transition-all shadow-lg overflow-hidden" aria-label="Notifications">
            <div className="relative z-10 flex h-full w-full items-center justify-center">
               <Bell size={24} />
            </div>
            {unread > 0 ? (
              <span className="absolute right-2 top-2 z-20 flex h-5 w-5 items-center justify-center bg-white text-[10px] font-bold text-neon-magenta">
                {unread}
              </span>
            ) : null}
            <div className="absolute inset-x-0 bottom-0 h-0 bg-white transition-all group-hover:h-full opacity-10" />
          </button>
        </div>
      </div>
    </header>
  );
}
