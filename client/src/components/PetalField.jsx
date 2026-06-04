import { useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';

// Ambient drifting dried petals/leaves, rendered as lightweight SVG behind the
// content. Purely decorative and disabled under prefers-reduced-motion.
export default function PetalField({ count = 14 }) {
  const reduce = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 10 + Math.random() * 18,
        delay: Math.random() * 16,
        duration: 14 + Math.random() * 14,
        hue: ['#6B2737', '#808000', '#826652', '#A3A368', '#8C3A4A'][i % 5],
        rotate: Math.random() * 360,
      })),
    [count]
  );

  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 24 24"
          width={p.size}
          height={p.size}
          className="absolute -bottom-12"
          style={{
            left: `${p.left}%`,
            opacity: 0.45,
            animation: `float ${p.duration}s linear ${p.delay}s infinite`,
            transform: `rotate(${p.rotate}deg)`,
          }}
        >
          <path
            d="M12 2c4 4 6 7 6 10a6 6 0 1 1-12 0c0-3 2-6 6-10z"
            fill={p.hue}
          />
        </svg>
      ))}
    </div>
  );
}
