import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import Polaroid from '../components/Polaroid.jsx';
import { gallery } from '../data/wedding.js';

const tilts = [-5, 3, -2, 4, -3, 5];

export default function Gallery() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="relative py-20 sm:py-28 px-4 bg-olive/5">
      <SectionTitle
        eyebrow="A few favorites"
        title="Mini Gallery"
        subtitle="snapshots of us"
      />

      <div className="mt-14 grid grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 max-w-4xl mx-auto place-items-center">
        {gallery.map((src, i) => (
          <Reveal key={src} delay={i * 0.04} className="flex justify-center">
            <button onClick={() => setActive(src)} aria-label={`Open photo ${i + 1}`}>
              <Polaroid
                src={src}
                alt={`Gallery photo ${i + 1}`}
                label={`photo ${i + 1}`}
                caption={['us', 'always', 'forever', 'you & me', 'cheers', 'love'][i % 6]}
                tilt={tilts[i % tilts.length]}
                tape={false}
                imgClassName="h-40 w-40 sm:h-48 sm:w-48"
              />
            </button>
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center p-6 bg-burgundy-dark/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.85, rotate: -2 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              className="bg-white p-4 pb-8 shadow-lift max-w-lg w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Polaroid
                src={active}
                alt="Selected photo"
                label="photo"
                tilt={0}
                tape={false}
                imgClassName="h-[60vh] w-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
