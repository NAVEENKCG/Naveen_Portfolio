/* Lightweight static grain overlay — zero SVG feTurbulence and zero mix-blend-mode
   so scrolling stays locked at 60/120fps without full-viewport compositor passes. */
export function Grain() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[9999] pointer-events-none opacity-[0.03]"
      style={{
        backgroundImage:
          'radial-gradient(rgba(255,255,255,0.7) 0.5px, transparent 0.5px)',
        backgroundSize: '4px 4px',
        transform: 'translateZ(0)',
      }}
    />
  )
}
