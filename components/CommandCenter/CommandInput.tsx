'use client';

import { Send } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { NeonButton } from '@/components/Common/NeonButton';
import { sampleCommands } from '@/utils/constants';

interface CommandInputProps {
  onCommand: (command: string) => void;
  isProcessing?: boolean;
}

export function CommandInput({ onCommand, isProcessing }: CommandInputProps) {
  const [value, setValue] = useState('');

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!value.trim()) return;
    onCommand(value.trim());
    setValue('');
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="operator@neon:~$ schedule my next objective"
          className="min-h-12 flex-1 border border-neon-cyan/40 bg-black/55 px-4 font-mono text-sm text-neon-cyan outline-none transition placeholder:text-neon-cyan/35 focus:border-neon-cyan focus:shadow-neon-cyan focus:animate-pulse"
        />
        <NeonButton type="submit" disabled={isProcessing}>
          <Send size={16} /> Execute
        </NeonButton>
      </div>
      <div className="flex flex-wrap gap-2">
        {sampleCommands.map((command) => (
          <button key={command} type="button" onClick={() => setValue(command)} className="border border-neon-purple/35 bg-neon-purple/10 px-2 py-1 text-left font-mono text-[11px] text-neon-purple transition hover:border-neon-purple">
            {command}
          </button>
        ))}
      </div>
    </form>
  );
}
