export function LoadingSpinner() {
  return (
    <div className="relative h-9 w-9" aria-label="Loading">
      <span className="absolute inset-0 border border-neon-cyan/25" />
      <span className="absolute inset-1 animate-spin border border-neon-cyan border-t-transparent shadow-neon-cyan" />
      <span className="absolute inset-3 bg-neon-cyan shadow-neon-cyan" />
    </div>
  );
}
