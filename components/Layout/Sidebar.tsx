'use client';

import { BarChart3, CalendarDays, Command, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const links = [
  { href: '/', label: 'Command', icon: Command },
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 }
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <aside className={clsx('border-r border-neon-cyan/25 bg-black/30 px-3 py-5 backdrop-blur', className)}>
      <nav className="flex flex-col gap-2">
        {links.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={clsx(
              'flex items-center gap-3 border px-3 py-3 font-display text-xs uppercase tracking-[0.16em] transition duration-300 hover:animate-glitch',
              pathname === href ? 'border-neon-magenta bg-neon-magenta/10 text-neon-magenta shadow-neon-glow-purple' : 'border-transparent text-white/40 hover:border-neon-magenta/50 hover:bg-neon-magenta/5 hover:text-neon-magenta'
            )}
          >
            <Icon size={18} />
            {label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
