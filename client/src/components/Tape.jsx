// A strip of translucent washi tape to stick photos/cards onto the page.
export default function Tape({ className = '', rotate = -4, color = 'olive' }) {
  const tones = {
    olive: 'bg-olive/25',
    burgundy: 'bg-burgundy/20',
    sand: 'bg-sand/60',
  };
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-7 w-24 ${tones[color] || tones.olive} ${className}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        boxShadow: 'inset 0 0 30px rgba(255,255,255,0.25)',
        maskImage:
          'linear-gradient(90deg, transparent 0, #000 6px, #000 calc(100% - 6px), transparent 100%)',
      }}
    />
  );
}
