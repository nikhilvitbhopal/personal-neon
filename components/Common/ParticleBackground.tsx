const particles = [
  '0101', 'SYS', 'TASK', 'AI', '0xFF', 'RUN', 'SYNC', '88', 'ROOT', 'BOOT', 'EXEC', 'NULL', '>>>', '[[ ]]', '{ }',
  'λ', 'Ω', 'Δ', 'STATUS_OK', 'CPU_LINK', 'OPERATOR_ID', 'CORE_INIT', 'DATA_STREAM', 'UDP_772'
];

export function ParticleBackground() {
  const colors = ['text-neon-green/30', 'text-neon-cyan/20', 'text-neon-purple/20', 'text-neon-magenta/15'];
  
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {particles.map((particle, index) => (
        <span
          key={`${particle}-${index}`}
          className={`absolute animate-float font-display text-[9px] uppercase tracking-widest ${colors[index % colors.length]}`}
          style={{
            left: `${(index * 13.7) % 100}%`,
            top: `${(index * 17.3) % 100}%`,
            animationDelay: `${index * 0.2}s`,
            animationDuration: `${4 + (index % 6)}s`,
            opacity: 0.1 + (index % 5) * 0.05
          }}
        >
          {particle}
        </span>
      ))}
    </div>
  );
}
