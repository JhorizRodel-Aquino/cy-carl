import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useReducedMotion } from 'framer-motion';

// Wax-sealed envelope that opens (flap lifts, invitation card slides up and out)
// on load. Tap to re-open on touch; renders pre-opened under reduced motion.
export default function Envelope({ children }) {
  const reduce = useReducedMotion();
  const root = useRef(null);
  const flap = useRef(null);
  const seal = useRef(null);
  const card = useRef(null);
  const [open, setOpen] = useState(false);

  const play = () => {
    if (open) return;
    setOpen(true);
    if (reduce) return;
    const tl = gsap.timeline();
    tl.to(seal.current, { scale: 0, opacity: 0, duration: 0.3, ease: 'back.in(2)' })
      .to(flap.current, { rotateX: 180, duration: 0.7, ease: 'power2.inOut' }, '-=0.05')
      .set(flap.current, { zIndex: 1 })
      .to(
        card.current,
        { y: '-58%', duration: 0.9, ease: 'power3.out' },
        '-=0.2'
      )
      .to(card.current, { scale: 1.04, duration: 0.5, ease: 'power1.out' }, '-=0.4');
  };

  useEffect(() => {
    if (reduce) {
      setOpen(true);
      return;
    }
    const id = setTimeout(play, 700);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <div
      ref={root}
      className="relative mx-auto w-[300px] sm:w-[380px]"
      style={{ perspective: '1200px' }}
    >
      {/* The invitation card. Starts tucked inside; slides up on open. */}
      <div
        ref={card}
        className={`absolute left-1/2 -translate-x-1/2 bottom-3 w-[88%] z-[2] ${
          reduce ? '!translate-y-[-58%]' : ''
        }`}
        style={reduce ? { transform: 'translate(-50%, -58%)' } : undefined}
      >
        <div className="paper torn-edge px-5 py-6 text-center shadow-lift">{children}</div>
      </div>

      {/* Envelope body */}
      <div className="relative h-[210px] sm:h-[250px] z-[3]">
        {/* back / pocket base */}
        <div className="absolute inset-0 rounded-md bg-burgundy shadow-lift" />
        {/* front pocket (triangle sides) */}
        <div
          className="absolute inset-0 rounded-md"
          style={{
            clipPath: 'polygon(0 38%, 50% 100%, 100% 38%, 100% 100%, 0 100%)',
            background: 'linear-gradient(160deg, #7a2d3f, #5a1f2d)',
          }}
        />
        <div
          className="absolute inset-0 rounded-md opacity-40"
          style={{ clipPath: 'polygon(0 38%, 50% 100%, 0 100%)', background: '#4A1A26' }}
        />
        <div
          className="absolute inset-0 rounded-md opacity-40"
          style={{ clipPath: 'polygon(100% 38%, 50% 100%, 100% 100%)', background: '#4A1A26' }}
        />

        {/* Flap (opens upward/back) */}
        <div
          ref={flap}
          className="absolute inset-x-0 top-0 h-1/2 z-[5] origin-top"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="absolute inset-0"
            style={{
              clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              background: 'linear-gradient(180deg, #8C3A4A, #6B2737)',
              backfaceVisibility: 'hidden',
            }}
          />
        </div>

        {/* Wax seal */}
        <button
          ref={seal}
          type="button"
          onClick={play}
          aria-label="Open the invitation"
          className="absolute left-1/2 top-[42%] z-[6] -translate-x-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-olive shadow-lift flex items-center justify-center cursor-pointer"
          style={{ boxShadow: '0 6px 16px rgba(0,0,0,0.35), inset 0 2px 6px rgba(255,255,255,0.25)' }}
        >
          <span className="font-script text-cream text-2xl leading-none">C&amp;C</span>
        </button>
      </div>

      {!open && !reduce && (
        <p className="absolute -bottom-8 left-0 right-0 text-center font-hand text-lg text-sepia animate-pulse">
          tap the seal to open
        </p>
      )}
    </div>
  );
}
