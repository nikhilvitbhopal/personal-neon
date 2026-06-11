'use client';

import { useState, useEffect, useCallback } from 'react';
import type { ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { GridBackground } from '@/components/Common/GridBackground';
import { ParticleBackground } from '@/components/Common/ParticleBackground';
import { ScanlineEffect } from '@/components/Common/ScanlineEffect';
import { BootSequence } from '@/components/Common/BootSequence';
import { Header } from '@/components/Layout/Header';
import { Sidebar } from '@/components/Layout/Sidebar';
import { NotificationCenter } from '@/components/Notifications/NotificationCenter';
import { StatusBar } from '@/components/Layout/StatusBar';

export function MainLayout({ children }: { children: ReactNode }) {
  const [booting, setBooting] = useState(true);

  // Check if already booted in this session
  useEffect(() => {
    const isBooted = sessionStorage.getItem('neon_booted');
    if (isBooted) {
      setBooting(false);
    }
  }, []);

  const handleBootComplete = useCallback(() => {
    setBooting(false);
    sessionStorage.setItem('neon_booted', 'true');
  }, []);

  return (
    <div className="crt-curve screen-vignette min-h-screen overflow-hidden text-neon-cyan selection:bg-neon-cyan selection:text-neon-black">
      {booting && <BootSequence onComplete={handleBootComplete} />}
      <GridBackground />
      <ParticleBackground />
      <ScanlineEffect />
      <Header />
      <div className="flex min-h-[calc(100vh-66px)]">
        <main className="flex-1 w-full overflow-y-auto">{children}</main>
      </div>
      <NotificationCenter />
      <StatusBar />
      <Toaster position="bottom-right" />
    </div>
  );
}
