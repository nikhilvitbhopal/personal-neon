'use client';

import { useEffect, useState } from 'react';

export function FormattedTime({ date, className }: { date: string | Date; className?: string }) {
  const [formatted, setFormatted] = useState<string | null>(null);

  useEffect(() => {
    const d = typeof date === 'string' ? new Date(date) : date;
    setFormatted(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
  }, [date]);

  if (!formatted) {
    // Return a placeholder or just space to maintain layout during hydration
    return <span className={className}>--:--</span>;
  }

  return <time className={className} dateTime={new Date(date).toISOString()}>{formatted}</time>;
}
