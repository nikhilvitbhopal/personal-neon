'use client';

import clsx from 'clsx';
import { FormattedTime } from '@/components/Common/FormattedTime';

export interface ChatMessageModel {
  id: string;
  role: 'user' | 'system';
  content: string;
  createdAt: string;
}

export function ChatMessage({ message }: { message: ChatMessageModel }) {
  const isSystem = message.role === 'system';
  return (
    <div className={clsx('flex flex-col', isSystem ? 'items-start' : 'items-end')}>
      <div
        className={clsx(
          'w-full max-w-[94%] border bg-black/70 shadow-2xl backdrop-blur-md transition-all duration-300',
          isSystem
            ? 'border-neon-magenta/50 shadow-neon-magenta/10 hover:border-neon-magenta/80'
            : 'border-neon-cyan/50 shadow-neon-cyan/5 hover:border-neon-cyan/80'
        )}
      >
        <div className={clsx(
          'flex items-center justify-between border-b px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.2em]',
          isSystem ? 'border-neon-magenta/30 text-neon-magenta/80 bg-neon-magenta/5' : 'border-neon-cyan/30 text-neon-cyan/80 bg-neon-cyan/5'
        )}>
          <div className="flex items-center gap-3">
            <span className={clsx('h-1.5 w-1.5 rounded-none rotate-45', isSystem ? 'bg-neon-magenta animate-pulse' : 'bg-neon-cyan')} />
            <span className="animate-glitch-2">
               {isSystem ? 'UNIT://NEON_CORE' : 'UNIT://OPERATOR_LINK'}
            </span>
            <span className="opacity-30 border-l border-white/20 pl-2">#{message.id.substring(0, 8)}</span>
          </div>
          <div className="flex items-center gap-2">
             <FormattedTime date={message.createdAt} />
             <div className="h-1 w-1 rounded-full bg-white/20" />
          </div>
        </div>
        <div className={clsx(
          'p-4 font-mono text-xs leading-relaxed selection:bg-neon-magenta selection:text-white',
          isSystem ? 'text-neon-magenta/90 drop-shadow-[0_0_1px_rgba(255,0,128,0.5)]' : 'text-neon-cyan/90'
        )}>
          {message.content}
        </div>
        <div className={clsx(
          'h-px w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-20',
          isSystem ? 'text-neon-magenta' : 'text-neon-cyan'
        )} />
      </div>
    </div>
  );
}
