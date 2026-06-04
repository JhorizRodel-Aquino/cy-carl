import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

// A cut-out paper doll whose "outfit" takes the first allowed color, with the
// full palette shown as little tabbed swatches below — tap/hover to see the hex.
export default function PaperDoll({ role, type = 'femme', note, colors, barong }) {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(colors[0]);
  const outfit = active?.hex || colors[0].hex;

  return (
    <div className="flex flex-col items-center text-center">
      <motion.div
        className="relative w-32 h-52"
        animate={reduce ? undefined : { rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: 'top center' }}
      >
        {/* little paper tab at the head */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-2 w-6 h-3 bg-cream stitched rounded-t-sm" />
        <svg viewBox="0 0 120 200" className="w-full h-full drop-shadow-[0_8px_10px_rgba(58,46,40,0.25)]">
          {/* head */}
          <circle cx="60" cy="28" r="20" fill="#e7c9a8" stroke="#a8835f" strokeWidth="1.5" />
          {/* hair differs by silhouette */}
          {type === 'femme' ? (
            <path d="M40 28 Q40 2 60 2 Q80 2 80 28 Q80 14 60 14 Q40 14 40 28Z" fill="#3a2e28" />
          ) : (
            <path d="M42 22 Q44 6 60 6 Q76 6 78 22 Q70 14 60 14 Q50 14 42 22Z" fill="#3a2e28" />
          )}

          {type === 'femme' ? (
            // dress
            <g>
              <path
                d="M60 48 L74 64 L88 184 L32 184 L46 64 Z"
                fill={outfit}
                stroke="#00000022"
                strokeWidth="1.5"
              />
              <path d="M46 64 L60 48 L74 64 L60 78 Z" fill="#ffffff22" />
            </g>
          ) : (
            // barong + black pants
            <g>
              <rect x="50" y="120" width="9" height="62" fill="#1a1a1a" />
              <rect x="61" y="120" width="9" height="62" fill="#1a1a1a" />
              <path
                d="M44 50 L76 50 L80 128 L40 128 Z"
                fill={barong ? '#f3ecd9' : outfit}
                stroke="#cdbd9a"
                strokeWidth="1.5"
              />
              <line x1="60" y1="52" x2="60" y2="126" stroke="#d9cba6" strokeWidth="1.5" />
              <path d="M52 54 L60 60 L68 54" fill="none" stroke="#d9cba6" strokeWidth="1.5" />
            </g>
          )}
          {/* arms */}
          <path
            d={type === 'femme' ? 'M48 54 L34 96' : 'M46 54 L36 100'}
            stroke="#e7c9a8"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d={type === 'femme' ? 'M72 54 L86 96' : 'M74 54 L84 100'}
            stroke="#e7c9a8"
            strokeWidth="7"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      <h3 className="font-title text-xl font-semibold text-burgundy mt-3">{role}</h3>
      <p className="font-hand text-lg text-sepia leading-tight">{note}</p>

      {/* swatch tabs */}
      <div className="flex flex-wrap justify-center gap-2 mt-3 max-w-[16rem]">
        {colors.map((c) => (
          <button
            key={c.hex}
            type="button"
            onMouseEnter={() => setActive(c)}
            onFocus={() => setActive(c)}
            onClick={() => setActive(c)}
            title={`${c.name} ${c.hex}`}
            aria-label={`${c.name} ${c.hex}`}
            className={`h-7 w-7 rounded-full border-2 transition-transform ${
              active?.hex === c.hex ? 'scale-125 border-ink' : 'border-white/80'
            }`}
            style={{ backgroundColor: c.hex }}
          />
        ))}
      </div>
      <p className="font-type text-[11px] text-ink/70 mt-2 h-4">
        {active ? `${active.name} · ${active.hex}` : ''}
      </p>
    </div>
  );
}
