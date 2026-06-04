import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle.jsx';
import Reveal from '../components/Reveal.jsx';
import { faqs } from '../data/wedding.js';

function Item({ index, q, a, isOpen, onToggle }) {
  return (
    <div className="paper rounded-md shadow-paper overflow-hidden">
      <button
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full flex items-start gap-4 text-left px-5 py-4"
      >
        <span className="font-type text-burgundy text-lg shrink-0">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="font-title text-lg sm:text-xl font-semibold text-ink flex-1">{q}</span>
        <span
          className={`font-type text-burgundy text-xl shrink-0 transition-transform ${
            isOpen ? 'rotate-45' : ''
          }`}
        >
          +
        </span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <p className="font-body text-lg text-ink/80 px-5 pb-5 pl-14 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Faqs() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faqs" className="relative py-20 sm:py-28 px-4">
      <SectionTitle
        eyebrow="Good to know"
        title="FAQs"
        subtitle="questions, answered"
      />
      <div className="mt-12 mx-auto max-w-3xl space-y-4">
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 0.03}>
            <Item
              index={i}
              q={f.q}
              a={f.a}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
            />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
