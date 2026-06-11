'use client';

import { Bot, Check, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { GlassPanel } from '@/components/Common/GlassPanel';
import { NeonButton } from '@/components/Common/NeonButton';
import { ChatMessage, type ChatMessageModel } from '@/components/AIAssistant/ChatMessage';

export type { ChatMessageModel };

interface ChatPanelProps {
  messages: ChatMessageModel[];
  onOptimize: () => void;
  canOptimize: boolean;
  isTyping?: boolean;
}

export function ChatPanel({ messages, onOptimize, canOptimize, isTyping }: ChatPanelProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  return (
    <GlassPanel as="aside" className="flex h-full min-h-[420px] flex-col">
      <div className="mb-4 flex items-center gap-2 border-b border-neon-cyan/25 pb-3 font-display text-sm uppercase tracking-[0.2em]">
        <Bot size={18} />
        AI Manager
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {messages.map((message) => <ChatMessage key={message.id} message={message} />)}
        {isTyping ? <div className="w-fit border border-neon-cyan/40 bg-neon-cyan/10 px-3 py-2 font-mono text-neon-cyan">NEON typing<span className="animate-pulse">...</span></div> : null}
        <div ref={bottomRef} />
      </div>
      <div className="mt-4 flex gap-2 border-t border-neon-cyan/25 pt-3">
        <NeonButton type="button" onClick={onOptimize} disabled={!canOptimize}>
          <Check size={16} /> Optimize
        </NeonButton>
        <NeonButton type="button" tone="magenta" disabled>
          <X size={16} /> Reject
        </NeonButton>
      </div>
    </GlassPanel>
  );
}
