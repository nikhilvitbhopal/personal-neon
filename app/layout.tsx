import type { Metadata } from 'next';
import { MainLayout } from '@/components/Layout/MainLayout';
import './globals.css';

export const metadata: Metadata = {
  title: 'NEON Personal OS',
  description: 'Retro cyberpunk task manager and AI operating system'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MainLayout>{children}</MainLayout>
      </body>
    </html>
  );
}
