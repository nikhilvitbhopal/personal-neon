'use client';

import { Mic, Square } from 'lucide-react';
import { NeonButton } from '@/components/Common/NeonButton';
import { VoiceWaveform } from '@/components/CommandCenter/VoiceWaveform';
import { useVoiceInput } from '@/hooks/useVoiceInput';

interface VoiceInputProps {
  onCommand: (command: string) => void;
  isProcessing?: boolean;
}

export function VoiceInput({ onCommand, isProcessing }: VoiceInputProps) {
  const { isSupported, isRecording, transcript, confidence, error, start, stop } = useVoiceInput();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="h-12 w-full max-w-xs">{isRecording ? <VoiceWaveform /> : null}</div>
      <button
        type="button"
        onClick={isRecording ? stop : start}
        disabled={!isSupported || isProcessing}
        className="group relative grid h-32 w-32 place-items-center border-2 border-neon-magenta bg-black/60 text-neon-magenta shadow-neon-magenta transition-all duration-500 hover:scale-110 disabled:opacity-40"
        aria-label={isRecording ? 'Stop voice input' : 'Start voice input'}
      >
        <span className="absolute inset-[-12px] animate-neon-pulse border border-neon-magenta/40" />
        {isRecording ? <Square size={42} className="text-neon-magenta" fill="currentColor" /> : <Mic size={48} />}
      </button>
      <div className="h-4 w-full max-w-sm overflow-hidden border border-neon-magenta/30 bg-black/55 shadow-inner">
        <div className="h-full bg-neon-magenta shadow-neon-magenta transition-all duration-300" style={{ width: `${Math.max(confidence * 100, isRecording ? 42 : 0)}%` }} />
      </div>
      <p className="min-h-8 text-center font-mono text-sm uppercase tracking-widest text-neon-magenta/90">
        {error ? <span className="animate-glitch text-neon-orange">{error}</span> : transcript || (isSupported ? 'NEURAL LINK STANDBY' : 'UPLINK OFFLINE')}
        {isRecording ? <span className="ml-2 animate-pulse">|</span> : null}
      </p>
      {transcript ? (
        <NeonButton type="button" onClick={() => onCommand(transcript)} disabled={isProcessing}>
          Process Transcript
        </NeonButton>
      ) : null}
    </div>
  );
}
