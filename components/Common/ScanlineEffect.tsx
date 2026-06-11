export function ScanlineEffect() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden mix-blend-screen">
      {/* Pattern scanlines */}
      <div className="absolute inset-0 opacity-[0.12] [background:repeating-linear-gradient(0deg,rgba(0,255,255,.2)_0,rgba(0,255,255,.2)_1px,transparent_1px,transparent_4px)]" />
      
      {/* Moving scanline bar */}
      <div className="absolute inset-x-0 h-2 bg-neon-cyan/10 blur-[1px] animate-scanlines" />
      
      {/* CRT Vignette & Flicker */}
      <div className="absolute inset-0 animate-flicker bg-[radial-gradient(ellipse_at_center,transparent_50%,rgba(0,0,0,.5)_100%)]" />
      
      {/* Subtle chromatic aberration overlay effect (optional color tint) */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))]" />
    </div>
  );
}
