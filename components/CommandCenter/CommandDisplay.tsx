import { GlassPanel } from '@/components/Common/GlassPanel';
import { GlowText } from '@/components/Common/GlowText';

interface CommandDisplayProps {
  history: string[];
}

export function CommandDisplay({ history }: CommandDisplayProps) {
  return (
    <GlassPanel className="min-h-40">
      <h2 className="mb-3 font-display text-sm uppercase tracking-[0.22em]">
        <GlowText>Command Buffer</GlowText>
      </h2>
      <div className="space-y-2 font-mono text-xs">
        {history.length === 0 ? <p className="text-neon-cyan/45">Awaiting operator input...</p> : null}
        {history.slice(0, 5).map((command, index) => (
          <p key={`${command}-${index}`} className="border-l border-neon-cyan/40 pl-3 text-neon-cyan/85">
            <span className="text-neon-green">&gt;</span> {command}
          </p>
        ))}
      </div>
    </GlassPanel>
  );
}
