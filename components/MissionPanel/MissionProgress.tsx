export function MissionProgress({ value }: { value: number }) {
  return (
    <div>
      <div className="mb-2 flex justify-between font-mono text-[11px] text-neon-cyan/70">
        <span>MISSION COMPLETION</span>
        <span>{value}%</span>
      </div>
      <div className="h-3 border border-neon-cyan/30 bg-black/50">
        <div className="h-full bg-neon-green shadow-[0_0_16px_rgba(0,255,65,.65)] transition-all duration-500" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}
