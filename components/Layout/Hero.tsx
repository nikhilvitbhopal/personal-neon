'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useIsMounted } from '@/hooks/useIsMounted';

export function Hero() {
  const isMounted = useIsMounted();

  const scrollToMain = () => {
    const mainSection = document.getElementById('main-terminal');
    if (mainSection) {
      mainSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full min-h-[850px] flex items-center overflow-hidden border-b border-neon-magenta/50">
      {/* Background Image */}
      <Image
        src="/retro_hero.png"
        alt="NEON OS Interface"
        fill
        className="object-cover object-center scale-105 saturate-[1.3] brightness-[0.7]"
        priority
        unoptimized
      />
      
      {/* HUD Elements - Aggressive Gaming HUD */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
         <div className="absolute top-1/4 left-10 w-64 h-64 border-2 border-neon-magenta/20 rounded-full animate-[spin_20s_linear_infinite] border-dashed" />
         <div className="absolute top-1/2 right-10 w-96 h-96 border-4 border-neon-cyan/5 rounded-full animate-[spin_40s_linear_infinite_reverse]" />
         <div className="absolute bottom-10 left-1/4 w-[50vw] h-px bg-gradient-to-r from-transparent via-neon-magenta/40 to-transparent" />
         
         {/* Corner Accents */}
         <div className="absolute top-10 left-10 h-16 w-16 border-t-4 border-l-4 border-neon-magenta shadow-neon-magenta" />
         <div className="absolute top-10 right-10 h-16 w-16 border-t-4 border-r-4 border-neon-magenta shadow-neon-magenta" />
         <div className="absolute bottom-10 left-10 h-16 w-16 border-b-4 border-l-4 border-neon-magenta shadow-neon-magenta" />
         <div className="absolute bottom-10 right-10 h-16 w-16 border-b-4 border-r-4 border-neon-magenta shadow-neon-magenta" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-neon-black via-neon-black/50 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-neon-black/90 via-transparent to-transparent" />
      
      {/* Scanline / Grain Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.06] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      <div className="relative z-10 w-full max-w-[1700px] mx-auto px-8 lg:px-12 flex flex-col items-start justify-center">
        <motion.div
           initial={{ opacity: 0, x: -100 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
           className="max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-10">
            <span className="h-1 w-20 bg-neon-magenta shadow-neon-magenta" />
            <p className="font-mono text-xs uppercase tracking-[0.8em] text-neon-magenta animate-pulse">UPLINK_PROTOCOL_A7</p>
          </div>
          
          <h1 className="holographic-text font-display text-8xl md:text-[14rem] uppercase tracking-tighter leading-[0.75] mb-12 drop-shadow-[0_0_60px_rgba(255,0,128,0.8)]">
            NEON
          </h1>
          
          <div className="flex flex-col gap-10 md:flex-row md:items-center">
            <button 
              onClick={scrollToMain}
              className="group relative flex items-center justify-center gap-4 bg-neon-magenta px-12 py-6 font-display text-xl tracking-[0.4em] text-white shadow-[0_0_30px_#ff0080] transition-all hover:scale-110 active:scale-95"
            >
               <span className="absolute inset-0 border-2 border-white scale-90 opacity-0 transition-all group-hover:scale-110 group-hover:opacity-50" />
               START MISSION
            </button>
            <div className="max-w-sm pl-8 border-l-2 border-neon-magenta/30">
               <p className="text-white font-mono text-sm uppercase tracking-widest leading-loose">
                  Neural link sync: <span className="text-neon-green">ACTIVE</span><br />
                  Temporal nodes: <span className="text-neon-cyan">STABLE</span><br />
                  <span className="text-white/40 italic">System ready for realignment.</span>
               </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Floating Game Data Particles - Client-side only */}
      {isMounted && [...Array(10)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{ y: '-20vh', opacity: [0, 0.7, 0] }}
          transition={{
            duration: 15 + Math.random() * 25,
            repeat: Infinity,
            delay: i * 3,
            ease: "linear"
          }}
          className="absolute z-0 pointer-events-none font-mono text-[10px] text-neon-magenta/50 whitespace-nowrap"
          style={{ left: `${Math.random() * 100}%` }}
        >
          {`0x${(Math.random() * 0xFFFFFFFF >>> 0).toString(16).toUpperCase().padStart(8, '0')} - DATA_FRAG_${i}`}
        </motion.div>
      ))}

      {/* Scroll Indicator */}
      {isMounted && (
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 animate-bounce">
           <span className="font-mono text-[10px] tracking-[0.5em] text-white/30 uppercase">Scroll to realign</span>
           <div className="h-12 w-[1px] bg-gradient-to-b from-neon-magenta to-transparent" />
        </div>
      )}

      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-neon-black text-transparent" />
    </section>
  );
}
